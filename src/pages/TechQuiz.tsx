import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { quizQuestions, calculateResult, TechProfile } from "@/data/quizData";
import { ArrowRight, ArrowLeft, Sparkles, Mail, User } from "lucide-react";

type QuizStage = "intro" | "questions" | "collect-info" | "result";

const TechQuiz = () => {
  const navigate = useNavigate();
  const [stage, setStage] = useState<QuizStage>("intro");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [result, setResult] = useState<TechProfile | null>(null);

  const totalQuestions = quizQuestions.length;
  const progress = ((currentQuestion + 1) / totalQuestions) * 100;

  const handleStartQuiz = () => {
    setStage("questions");
  };

  const handleSelectOption = (optionIndex: number) => {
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

  const handleViewResult = () => {
    if (!firstName.trim() || !email.trim()) return;
    
    const calculatedResult = calculateResult(answers);
    setResult(calculatedResult);
    
    // Navigate to the course page
    navigate(`/courses/${calculatedResult.courseId}`);
  };

  const currentQuestionData = quizQuestions[currentQuestion];
  const selectedOption = answers[currentQuestionData?.id];

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-academy-light via-background to-primary/5 py-12 px-4">
        <div className="container mx-auto max-w-3xl">
          <AnimatePresence mode="wait">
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
                        <div className="text-3xl font-bold text-primary">{totalQuestions}</div>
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
                    >
                      Start Quiz <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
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
                      {currentQuestionData.question}
                    </h2>

                    <div className="space-y-3">
                      {currentQuestionData.options.map((option, index) => (
                        <motion.button
                          key={index}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handleSelectOption(index)}
                          className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-200 ${
                            selectedOption === index
                              ? "border-primary bg-primary/10 text-foreground"
                              : "border-border bg-background hover:border-primary/50 hover:bg-muted/50 text-foreground"
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                              selectedOption === index
                                ? "bg-primary text-primary-foreground"
                                : "bg-muted text-muted-foreground"
                            }`}>
                              {String.fromCharCode(65 + index)}
                            </span>
                            {option.text}
                          </span>
                        </motion.button>
                      ))}
                    </div>

                    {/* Navigation */}
                    <div className="flex justify-between pt-4">
                      <Button
                        variant="outline"
                        onClick={handlePrevQuestion}
                        disabled={currentQuestion === 0}
                        className="gap-2"
                      >
                        <ArrowLeft className="w-4 h-4" /> Previous
                      </Button>
                      <span className="text-sm text-muted-foreground self-center">
                        Select an option to continue
                      </span>
                    </div>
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
                          First Name
                        </label>
                        <Input
                          type="text"
                          placeholder="Enter your first name"
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          className="h-12"
                        />
                      </div>
                      <div className="space-y-2 text-left">
                        <label className="text-sm font-medium text-foreground flex items-center gap-2">
                          <Mail className="w-4 h-4 text-muted-foreground" />
                          Email Address
                        </label>
                        <Input
                          type="email"
                          placeholder="Enter your email address"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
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
          </AnimatePresence>
        </div>
      </div>
    </Layout>
  );
};

export default TechQuiz;
