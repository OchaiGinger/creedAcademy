
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { Award, CheckCircle, Clock, XCircle, Upload } from "lucide-react";

// Mock data for pending applications
const mockPendingApplications = [
  {
    id: "1",
    studentName: "John Smith",
    studentEmail: "john@example.com",
    courseTitle: "Web Development Fundamentals",
    projectLink: "https://github.com/johnsmith/web-project",
    description: "A comprehensive web application using React and Node.js",
    submittedAt: "2025-05-18T08:30:00",
    status: "pending"
  },
  {
    id: "2",
    studentName: "Emma Johnson",
    studentEmail: "emma@example.com",
    courseTitle: "JavaScript for Beginners",
    projectLink: "https://codepen.io/emma/pen/abcdef",
    description: "Interactive JavaScript quiz application",
    submittedAt: "2025-05-17T14:15:00",
    status: "pending"
  }
];

// Mock data for approved certificates
const mockIssuedCertificates = [
  {
    id: "3",
    studentName: "Michael Brown",
    studentEmail: "michael@example.com",
    courseTitle: "Python Programming",
    issuedAt: "2025-05-10T09:45:00",
  },
  {
    id: "4",
    studentName: "Sarah Wilson",
    studentEmail: "sarah@example.com",
    courseTitle: "Data Science Fundamentals",
    issuedAt: "2025-05-05T11:30:00",
  }
];

const AdminCertificates = () => {
  const { toast } = useToast();
  const [pendingApplications, setPendingApplications] = useState(mockPendingApplications);
  const [issuedCertificates, setIssuedCertificates] = useState(mockIssuedCertificates);
  const [reviewDialogOpen, setReviewDialogOpen] = useState(false);
  const [currentApplication, setCurrentApplication] = useState<typeof mockPendingApplications[0] | null>(null);
  const [certificateFile, setCertificateFile] = useState<File | null>(null);
  const [issueDialogOpen, setIssueDialogOpen] = useState(false);
  const [feedbackText, setFeedbackText] = useState("");

  const handleOpenReview = (application: typeof mockPendingApplications[0]) => {
    setCurrentApplication(application);
    setReviewDialogOpen(true);
  };

  const handleApprove = () => {
    if (!currentApplication) return;
    
    toast({
      title: "Application approved",
      description: `Certificate application for ${currentApplication.studentName} has been approved.`
    });
    
    // Update status to approved
    setPendingApplications(
      pendingApplications.map(app => 
        app.id === currentApplication.id ? {...app, status: "approved"} : app
      )
    );
    
    setReviewDialogOpen(false);
  };

  const handleReject = () => {
    if (!currentApplication || !feedbackText) return;
    
    toast({
      title: "Application rejected",
      description: `Feedback has been sent to ${currentApplication.studentName}.`
    });
    
    // Update status to rejected
    setPendingApplications(
      pendingApplications.map(app => 
        app.id === currentApplication.id ? {...app, status: "rejected", feedback: feedbackText} : app
      )
    );
    
    setReviewDialogOpen(false);
    setFeedbackText("");
  };

  const handleOpenIssue = (application: typeof mockPendingApplications[0]) => {
    setCurrentApplication(application);
    setIssueDialogOpen(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setCertificateFile(e.target.files[0]);
    }
  };

  const handleIssueCertificate = () => {
    if (!currentApplication || !certificateFile) return;
    
    // Add to issued certificates
    setIssuedCertificates([
      ...issuedCertificates,
      {
        id: currentApplication.id,
        studentName: currentApplication.studentName,
        studentEmail: currentApplication.studentEmail,
        courseTitle: currentApplication.courseTitle,
        issuedAt: new Date().toISOString(),
      }
    ]);
    
    // Remove from pending applications
    setPendingApplications(
      pendingApplications.filter(app => app.id !== currentApplication.id)
    );
    
    toast({
      title: "Certificate issued",
      description: `Certificate has been issued to ${currentApplication.studentName}.`
    });
    
    setIssueDialogOpen(false);
    setCertificateFile(null);
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-6">Certificate Management</h2>
        
        <Tabs defaultValue="pending">
          <TabsList className="mb-6">
            <TabsTrigger value="pending">Pending Applications</TabsTrigger>
            <TabsTrigger value="issued">Issued Certificates</TabsTrigger>
          </TabsList>
          
          <TabsContent value="pending" className="space-y-4">
            {pendingApplications.map(application => (
              <Card key={application.id} className="p-6">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-semibold">{application.courseTitle}</h3>
                      {application.status === "pending" && (
                        <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full">
                          Pending Review
                        </span>
                      )}
                      {application.status === "approved" && (
                        <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                          Approved
                        </span>
                      )}
                      {application.status === "rejected" && (
                        <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full">
                          Rejected
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-500 mt-1">Student: {application.studentName} ({application.studentEmail})</p>
                    <p className="text-sm mt-2">
                      <span className="font-medium">Project Link:</span>{" "}
                      <a href={application.projectLink} className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">
                        {application.projectLink}
                      </a>
                    </p>
                    <p className="mt-2 text-gray-700">{application.description}</p>
                    <p className="text-xs text-gray-500 mt-4">
                      Submitted on {new Date(application.submittedAt).toLocaleDateString()}
                    </p>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row md:flex-col gap-2 min-w-[120px]">
                    {application.status === "pending" && (
                      <Button 
                        onClick={() => handleOpenReview(application)} 
                        className="w-full"
                      >
                        Review
                      </Button>
                    )}
                    {application.status === "approved" && (
                      <Button 
                        onClick={() => handleOpenIssue(application)}
                        className="w-full bg-green-600 hover:bg-green-700"
                      >
                        Issue Certificate
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            ))}
            
            {pendingApplications.length === 0 && (
              <Card className="p-6">
                <div className="text-center py-8">
                  <div className="mb-4 mx-auto p-3 w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
                    <Clock className="h-8 w-8 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-medium">No Pending Applications</h3>
                  <p className="text-gray-500 mt-2">
                    There are currently no certificate applications pending review.
                  </p>
                </div>
              </Card>
            )}
          </TabsContent>
          
          <TabsContent value="issued" className="space-y-4">
            {issuedCertificates.map(certificate => (
              <Card key={certificate.id} className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <Award className="h-5 w-5 text-green-600" />
                      <h3 className="text-lg font-semibold">{certificate.courseTitle}</h3>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">
                      Issued to: {certificate.studentName} ({certificate.studentEmail})
                    </p>
                    <p className="text-xs text-gray-500 mt-4">
                      Issued on {new Date(certificate.issuedAt).toLocaleDateString()}
                    </p>
                  </div>
                  <Button variant="outline" size="sm">
                    View Certificate
                  </Button>
                </div>
              </Card>
            ))}
            
            {issuedCertificates.length === 0 && (
              <Card className="p-6">
                <div className="text-center py-8">
                  <div className="mb-4 mx-auto p-3 w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
                    <Award className="h-8 w-8 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-medium">No Issued Certificates</h3>
                  <p className="text-gray-500 mt-2">
                    No certificates have been issued yet.
                  </p>
                </div>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
      
      <Dialog open={reviewDialogOpen} onOpenChange={setReviewDialogOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Review Certificate Application</DialogTitle>
            <DialogDescription>
              Review the student's submission and provide feedback if necessary.
            </DialogDescription>
          </DialogHeader>
          
          {currentApplication && (
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-medium">Course</h4>
                <p>{currentApplication.courseTitle}</p>
              </div>
              
              <div>
                <h4 className="text-sm font-medium">Student</h4>
                <p>{currentApplication.studentName} ({currentApplication.studentEmail})</p>
              </div>
              
              <div>
                <h4 className="text-sm font-medium">Project Link</h4>
                <a 
                  href={currentApplication.projectLink} 
                  className="text-blue-600 hover:underline break-all" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  {currentApplication.projectLink}
                </a>
              </div>
              
              <div>
                <h4 className="text-sm font-medium">Project Description</h4>
                <p className="text-gray-700">{currentApplication.description}</p>
              </div>
              
              <div>
                <Label htmlFor="feedback" className="text-sm font-medium">
                  Feedback (required for rejection)
                </Label>
                <Textarea 
                  id="feedback" 
                  placeholder="Provide feedback for the student..."
                  className="mt-1"
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                />
              </div>
            </div>
          )}
          
          <DialogFooter className="flex flex-col sm:flex-row gap-2 sm:justify-between">
            <div className="flex gap-2">
              <Button 
                variant="outline"
                onClick={() => setReviewDialogOpen(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button 
                variant="destructive" 
                onClick={handleReject}
                disabled={!feedbackText.trim()}
                className="flex-1"
              >
                <XCircle className="mr-2 h-4 w-4" />
                Reject
              </Button>
            </div>
            <Button onClick={handleApprove} className="flex-1">
              <CheckCircle className="mr-2 h-4 w-4" />
              Approve
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      <Dialog open={issueDialogOpen} onOpenChange={setIssueDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Issue Certificate</DialogTitle>
            <DialogDescription>
              Upload the certificate to issue to the student.
            </DialogDescription>
          </DialogHeader>
          
          {currentApplication && (
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-medium">Student</h4>
                <p>{currentApplication.studentName} ({currentApplication.studentEmail})</p>
              </div>
              
              <div>
                <h4 className="text-sm font-medium">Course</h4>
                <p>{currentApplication.courseTitle}</p>
              </div>
              
              <div>
                <Label htmlFor="certificate" className="text-sm font-medium">
                  Upload Certificate (PDF)
                </Label>
                <Input 
                  id="certificate" 
                  type="file" 
                  accept=".pdf" 
                  className="mt-1"
                  onChange={handleFileChange}
                />
              </div>
            </div>
          )}
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setIssueDialogOpen(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleIssueCertificate} 
              disabled={!certificateFile}
              className="bg-green-600 hover:bg-green-700"
            >
              <Upload className="mr-2 h-4 w-4" />
              Issue Certificate
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminCertificates;
