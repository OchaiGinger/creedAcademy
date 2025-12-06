import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation, useQuery } from "convex/react";
import { useUser } from "@clerk/clerk-react";
import { motion, AnimatePresence } from "framer-motion";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, ArrowLeft, Sparkles, Mail, User } from "lucide-react";
import { api } from "../../convex/_generated/api";
type QuizStage = "intro" | "questions" | "collect-info" | "result";

interface QuizQuestion {
  id: string;
  text: string;
  type: "choice" | "short";
  choices?: string[];
}

const AI_GATEWAY_URL = "http://localhost:8787";

const TechQuiz = () => {
  const navigate = useNavigate();
  const { user, isSignedIn } = useUser();
  const saveQuizToConvex = useMutation(api.users.saveQuizResult);

  // Fetch user data from Convex if logged in
  const userEmail = user?.emailAddresses[0]?.emailAddress || "";
  const convexUser = useQuery(
    api.users.getUserProfile,
    userEmail ? { email: userEmail } : "skip"
  );

  const [stage, setStage] = useState<QuizStage>("intro");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any | null>(null);
  const [recommendations, setRecommendations] = useState<any[] | null>(null);
  const [saveStatus, setSaveStatus] = useState<{ success: boolean, message: string } | null>(null);

  // Pre-populate form with Clerk user data if logged in
  useEffect(() => {
    if (isSignedIn && user) {
      setEmail(user.emailAddresses[0]?.emailAddress || "");
      setFirstName(user.firstName || "");
    }
  }, [isSignedIn, user]);

  // Load previous quiz data if user has taken quiz before
  useEffect(() => {
    if (convexUser) {
      console.log("📋 Loaded user data from Convex:", convexUser);
      // Pre-populate recommendations if user has taken quiz before
      if (convexUser.recommendations) {
        setRecommendations(convexUser.recommendations);
      }
    }
  }, [convexUser]);

  // Fetch AI-generated questions on mount
  useEffect(() => {
    const fetchQuestions = async () => {
      setLoading(true);
      try {
        const resp = await fetch(`${AI_GATEWAY_URL}/generate-questions`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ subject: "tech careers", desiredCount: 8 }),
        });
        if (!resp.ok) throw new Error("Gateway error");
        const json = await resp.json();
        if (json.questions && Array.isArray(json.questions)) {
          const normalized = json.questions.map((q: any, idx: number) => {
            const id = q.id || `q${idx + 1}`;
            const type = q.type === 'choice' ? 'choice' : 'short';
            let choices: string[] = [];
            if (Array.isArray(q.choices)) {
              choices = q.choices.map((c: any) => (typeof c === 'string' ? c : (c?.text || String(c))));
            }
            if (type === 'choice' && choices.length === 0) {
              choices = ['Yes', 'No', 'Maybe'];
            }
            const tags = Array.isArray(q.tags) ? q.tags : (q.tags ? [q.tags] : []);
            return { id, text: q.text || '', type, choices, tags } as QuizQuestion;
          });
          setQuizQuestions(normalized);
        }
      } catch (e) {
        console.error("Failed to fetch questions from AI gateway:", e);
        // Fallback: use basic questions
        setQuizQuestions([
          {
            id: "q1",
            text: "What interests you most about tech?",
            type: "choice",
            choices: ["Building apps", "Data analysis", "Web design", "System security"],
          },
          {
            id: "q2",
            text: "How much coding experience do you have?",
            type: "choice",
            choices: ["None", "Beginner", "Intermediate", "Advanced"],
          },
          {
            id: "q3",
            text: "Which technology excites you most?",
            type: "choice",
            choices: ["AI/Machine Learning", "Cloud computing", "Mobile apps", "Blockchain"],
          },
          {
            id: "q4",
            text: "What's your learning style?",
            type: "choice",
            choices: ["Hands-on projects", "Video tutorials", "Books and docs", "Mix of all"],
          },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, []);

  const totalQuestions = quizQuestions.length;
  const progress = totalQuestions > 0 ? ((currentQuestion + 1) / totalQuestions) * 100 : 0;

  const handleStartQuiz = () => {
    setStage("questions");
  };

  const handleSelectOption = (optionIndex: number) => {
    if (!quizQuestions[currentQuestion]) return;
    const questionId = quizQuestions[currentQuestion].id;
    setAnswers(prev => ({ ...prev, [questionId]: optionIndex }));

    // Auto-advance to next question after a short delay
    setTimeout(() => {
      if (currentQuestion < totalQuestions - 1) {
        setCurrentQuestion(prev => prev + 1);
      } else {
        setStage("collect-info");
      }
    }, 300);
  };

  const handlePrevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const handleViewResult = async () => {
    if (!firstName.trim() || !email.trim()) return;

    setAnalyzing(true);
    setSaveStatus(null);

    try {
      // 1) Ask AI gateway to analyze answers
      const analyzeResp = await fetch(`${AI_GATEWAY_URL}/analyze`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers, questions: quizQuestions }),
      });

      if (!analyzeResp.ok) {
        throw new Error(`Analysis failed: ${analyzeResp.statusText}`);
      }

      const analyzeJson = await analyzeResp.json();
      const analysis = analyzeJson.analysis || analyzeJson;
      setAnalysisResult(analysis);

      // 2) Define courses for recommendations
      const courses: any[] = [
        { title: "Intro to Game Dev (Scratch)", tags: ["games", "scratch", "beginner"] },
        { title: "Websites for Kids (HTML & CSS)", tags: ["websites", "html", "css", "beginner"] },
        { title: "Beginner Python: Games and Fun", tags: ["games", "python", "beginner"] },
        { title: "Robotics Basics", tags: ["robots", "hardware", "science"] },
        { title: "Creative Design for Kids", tags: ["design", "art", "creative"] },
      ];

      // 3) Ask AI gateway to recommend courses
      const recommendResp = await fetch(`${AI_GATEWAY_URL}/recommend`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ analysis, courses }),
      });

      if (!recommendResp.ok) {
        throw new Error(`Recommendation failed: ${recommendResp.statusText}`);
      }

      const recommendJson = await recommendResp.json();
      const recs = recommendJson.recommendations || recommendJson;
      const recommendedCourses = recs?.topThree || [];
      const recommendedCourseNames = recommendedCourses.map((course: any) =>
        course.courseTitle || course.course?.title || course.title || course
      );

      setRecommendations(recs?.topRecommendations || recommendedCourses || []);

      // 4) Save user and quiz result to Convex
      try {
        // Ensure recommendedCourseNames is an array
        const coursesToSave = Array.isArray(recommendedCourseNames) ? recommendedCourseNames : [];
        const analysisToSave = analysis ? JSON.stringify(analysis) : JSON.stringify({});

        console.log("Calling saveQuizResult with:", {
          email,
          fullName: firstName,
          recommendedCourseNames: coursesToSave,
          analysis: analysisToSave,
        });

        const result = await saveQuizToConvex({
          email,
          fullName: firstName,
          recommendedCourseNames: coursesToSave,
          analysis: analysisToSave,
        });

        console.log("✅ Quiz result saved to Convex:", result);
        console.log("Full result object:", JSON.stringify(result));

        setSaveStatus({
          success: true,
          message: "Your results have been saved successfully to Convex!"
        });
      } catch (e) {
        const errorMsg = e instanceof Error ? e.message : String(e);
        console.error("❌ Failed to save quiz result:", e);
        console.error("Error details:", errorMsg);
        setSaveStatus({
          success: false,
          message: `Failed to save to Convex: ${errorMsg}`
        });
      }

    } catch (e) {
      console.error("Quiz analysis/recommendation pipeline failed:", e);
      setSaveStatus({
        success: false,
        message: "There was an error processing your quiz. Please try again."
      });
    } finally {
      setAnalyzing(false);
      setStage("result");
    }
  };

  const currentQuestionData = quizQuestions[currentQuestion];
  const selectedOption = currentQuestionData ? answers[currentQuestionData.id] : undefined;

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-academy-light via-background to-primary/5 py-12 px-4">
        <div className="container mx-auto max-w-3xl">
          <AnimatePresence mode="popLayout">
            {/* Intro Stage */}
            {stage === "intro" && (
              <motion.div
                key="intro"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="text-center space-y-8"
              >
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
                    <Sparkles className="w-4 h-4" />
                    Tech Career Quiz
                  </div>
                  <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground">
                    Discover Your Perfect <span className="text-primary">Tech Path</span>
                  </h1>
                  <p className="text-lg text-muted-foreground max-w-xl mx-auto">
                    Answer these short questions to get a recommended tech skill and a starter learning plan tailored just for you!
                  </p>
                </div>

                <Card className="bg-card/80 backdrop-blur border-primary/20">
                  <CardContent className="p-8 space-y-6">
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div className="space-y-2">
                        <div className="text-3xl font-bold text-primary">{totalQuestions || "?"}</div>
                        <div className="text-sm text-muted-foreground">Questions</div>
                      </div>
                      <div className="space-y-2">
                        <div className="text-3xl font-bold text-secondary">5</div>
                        <div className="text-sm text-muted-foreground">Minutes</div>
                      </div>
                      <div className="space-y-2">
                        <div className="text-3xl font-bold text-academy-tertiary">7</div>
                        <div className="text-sm text-muted-foreground">Paths</div>
                      </div>
                    </div>
                    <Button
                      size="lg"
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                      onClick={handleStartQuiz}
                      disabled={loading || totalQuestions === 0}
                    >
                      {loading ? "Loading questions..." : "Start Quiz"} <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>

                    {isSignedIn ? (
                      <div className="text-sm text-muted-foreground">
                        ✅ Signed in as <span className="font-semibold text-foreground">{user?.firstName}</span>
                        {convexUser?.recommendations && convexUser.recommendations.length > 0 && (
                          <div className="mt-2 text-xs text-accent">
                            📊 You've already taken this quiz. Taking it again will update your results.
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="text-center space-y-2">
                        <p className="text-sm text-muted-foreground">
                          Sign in to save your quiz results and track progress
                        </p>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => navigate("/auth/login")}
                          className="w-full"
                        >
                          Sign In with Clerk
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Questions Stage */}
            {stage === "questions" && currentQuestionData && (
              <motion.div
                key={`question-${currentQuestion}`}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="space-y-6"
              >
                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Question {currentQuestion + 1} of {totalQuestions}</span>
                    <span>{Math.round(progress)}% Complete</span>
                  </div>
                  <Progress value={progress} className="h-3" />
                </div>

                {/* Question Card */}
                <Card className="bg-card border-primary/20 shadow-lg">
                  <CardContent className="p-8 space-y-6">
                    <h2 className="text-2xl font-heading font-semibold text-foreground">
                      {currentQuestionData.text}
                    </h2>

                    {/* === MULTIPLE CHOICE === */}
                    {currentQuestionData.type === "choice" && currentQuestionData.choices && (
                      <div className="space-y-3">
                        {currentQuestionData.choices.map((choice, index) => (
                          <motion.button
                            key={index}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => handleSelectOption(index)}
                            className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-200 ${selectedOption === index
                              ? "border-primary bg-primary/10 text-foreground"
                              : "border-border bg-background hover:border-primary/50 hover:bg-muted/50 text-foreground"
                              }`}
                          >
                            <span className="flex items-center gap-3">
                              <span
                                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${selectedOption === index
                                  ? "bg-primary text-primary-foreground"
                                  : "bg-muted text-muted-foreground"
                                  }`}
                              >
                                {String.fromCharCode(65 + index)}
                              </span>
                              {choice}
                            </span>
                          </motion.button>
                        ))}
                      </div>
                    )}

                    {/* === SHORT ANSWER === */}
                    {currentQuestionData.type === "short" && (
                      <div className="space-y-4">
                        <Input
                          value={answers[currentQuestionData.id] || ""}
                          placeholder="Type your answer..."
                          onChange={(e) =>
                            setAnswers((prev) => ({
                              ...prev,
                              [currentQuestionData.id]: e.target.value,
                            }))
                          }
                          className="p-4"
                        />

                        <Button
                          disabled={!answers[currentQuestionData.id]}
                          onClick={() => {
                            if (currentQuestion < totalQuestions - 1) {
                              setCurrentQuestion((prev) => prev + 1);
                            } else {
                              setStage("collect-info");
                            }
                          }}
                          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                        >
                          Send <ArrowRight className="ml-2 w-5 h-5" />
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>

              </motion.div>
            )}

            {/* Collect Info Stage */}
            {stage === "collect-info" && (
              <motion.div
                key="collect-info"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="text-center space-y-8"
              >
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full text-sm font-medium">
                    <Sparkles className="w-4 h-4" />
                    Quiz Completed!
                  </div>
                  <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground">
                    Where do we send your goodies? 😊
                  </h1>
                  <p className="text-lg text-muted-foreground max-w-xl mx-auto">
                    Enter your details below and get <span className="text-primary font-semibold">INSTANT</span> access to your personalized result…
                  </p>
                </div>

                <Card className="bg-card/80 backdrop-blur border-primary/20 max-w-md mx-auto">
                  <CardContent className="p-8 space-y-6">
                    <div className="space-y-4">
                      <div className="space-y-2 text-left">
                        <label className="text-sm font-medium text-foreground flex items-center gap-2">
                          <User className="w-4 h-4 text-muted-foreground" />
                          First Name {isSignedIn && <span className="text-xs text-accent">✓ From Clerk</span>}
                        </label>
                        <Input
                          type="text"
                          placeholder="Enter your first name"
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          disabled={isSignedIn}
                          className="h-12"
                        />
                      </div>
                      <div className="space-y-2 text-left">
                        <label className="text-sm font-medium text-foreground flex items-center gap-2">
                          <Mail className="w-4 h-4 text-muted-foreground" />
                          Email Address {isSignedIn && <span className="text-xs text-accent">✓ From Clerk</span>}
                        </label>
                        <Input
                          type="email"
                          placeholder="Enter your email address"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          disabled={isSignedIn}
                          className="h-12"
                        />
                      </div>
                    </div>

                    <Button
                      size="lg"
                      className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                      onClick={handleViewResult}
                      disabled={!firstName.trim() || !email.trim()}
                    >
                      View Result <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>

                    <p className="text-xs text-muted-foreground">
                      We respect your privacy. Your information is safe with us.
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            )}
            {/* Analyzing Loader */}
            {analyzing && (
              <motion.div
                key="analyzing"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="text-center py-12"
              >
                <Card className="max-w-md mx-auto">
                  <CardContent className="p-8 space-y-4">
                    <div className="text-xl font-semibold">Analyzing your answers…</div>
                    <div className="text-sm text-muted-foreground">We are comparing your answers with available courses and picking the best fit. This usually takes a few seconds.</div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Result Stage: show AI analysis + recommendations before navigating */}
            {stage === "result" && (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <Card className="bg-card border-primary/20">
                  <CardContent className="p-8">
                    <h2 className="text-2xl font-heading font-semibold">Your Quiz Analysis</h2>

                    {/* Save Status Message */}
                    {saveStatus && (
                      <div className={`mb-4 p-3 rounded-md ${saveStatus.success ? 'bg-green-50 text-green-800 border border-green-200' : 'bg-yellow-50 text-yellow-800 border border-yellow-200'}`}>
                        <div className="font-medium">{saveStatus.message}</div>
                        {saveStatus.success === false && (
                          <div className="text-sm mt-1">
                            You can still view your recommendations below. Try refreshing the page or checking your Convex deployment.
                          </div>
                        )}
                      </div>
                    )}

                    {analysisResult ? (
                      <div className="mt-4 space-y-3 text-left">
                        {analysisResult.kidFriendlySummary && (
                          <div className="text-lg">{analysisResult.kidFriendlySummary}</div>
                        )}
                        {analysisResult.strengths && (
                          <div>
                            <div className="font-medium">Strengths:</div>
                            <ul className="list-disc ml-5 text-sm">
                              {analysisResult.strengths.map((s: any, i: number) => (
                                <li key={i}>{s.topic} ({Math.round((s.score || 0) * 100)}%)</li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {analysisResult.weaknesses && (
                          <div>
                            <div className="font-medium">Areas to build:</div>
                            <ul className="list-disc ml-5 text-sm">
                              {analysisResult.weaknesses.map((w: any, i: number) => (
                                <li key={i}>{w.topic}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="mt-4">No analysis available.</div>
                    )}

                    <div className="mt-6">
                      <h3 className="text-lg font-medium">Recommended Courses</h3>
                      {Array.isArray(recommendations) && recommendations.length > 0 ? (
                        <ul className="mt-3 space-y-2">
                          {recommendations.map((r: any, idx: number) => (
                            <li key={idx} className="p-3 border rounded">
                              <div className="font-bold">{r.courseTitle || r.course?.title || r.title}</div>
                              {r.reason && <div className="text-sm text-muted">{r.reason}</div>}
                              {r.confidence && <div className="text-xs mt-1">Confidence: {Math.round(r.confidence * 100)}%</div>}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <div className="mt-2 text-sm text-muted-foreground">No recommendations available.</div>
                      )}
                    </div>

                    <div className="mt-6 flex gap-3">
                      <Button onClick={() => navigate('/courses', { state: { recommendations } })} className="bg-primary text-primary-foreground">Browse Courses</Button>
                      <Button variant="outline" onClick={() => navigate('/courses')}>All Courses</Button>
                    </div>

                    {/* Debug section - can be removed in production */}
                    <div className="mt-6 p-3 bg-gray-50 rounded-md text-xs text-gray-600">
                      <div className="font-medium">Debug Info:</div>
                      <div>Convex URL: {import.meta.env.VITE_CONVEX_URL || 'Not set'}</div>
                      <div>AI Gateway: {AI_GATEWAY_URL}</div>
                      <div>Questions loaded: {quizQuestions.length}</div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </div>
    </Layout>
  );
};

export default TechQuiz;