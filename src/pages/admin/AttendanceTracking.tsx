import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { 
  ArrowLeft,
  Calendar,
  Users,
  CheckCircle,
  XCircle,
  Search as SearchIcon,
  Download,
  Save
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Layout from "@/components/Layout";
import { useToast } from "@/hooks/use-toast";

// Mock data for attendance
const mockAttendance = [
  { 
    studentId: "STU001", 
    name: "Alice Johnson", 
    attendance: Array.from({length: 31}, (_, i) => Math.random() > 0.2)
  },
  { 
    studentId: "STU002", 
    name: "Bob Smith", 
    attendance: Array.from({length: 31}, (_, i) => Math.random() > 0.15)
  },
  { 
    studentId: "STU003", 
    name: "Carol Davis", 
    attendance: Array.from({length: 31}, (_, i) => Math.random() > 0.1)
  },
  { 
    studentId: "STU004", 
    name: "David Wilson", 
    attendance: Array.from({length: 31}, (_, i) => Math.random() > 0.25)
  },
  { 
    studentId: "STU005", 
    name: "Eva Brown", 
    attendance: Array.from({length: 31}, (_, i) => Math.random() > 0.18)
  },
];

export default function AttendanceTracking() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [selectedMonth, setSelectedMonth] = useState("september");
  const [selectedBranch, setSelectedBranch] = useState("cs");
  const [attendanceData, setAttendanceData] = useState(mockAttendance);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  const getDaysInMonth = () => {
    // For demo purposes, showing 31 days
    return 31;
  };

  const toggleAttendance = (studentIndex: number, dayIndex: number) => {
    const updated = [...attendanceData];
    updated[studentIndex].attendance[dayIndex] = !updated[studentIndex].attendance[dayIndex];
    setAttendanceData(updated);
    setHasUnsavedChanges(true);
  };

  const handleSave = () => {
    setHasUnsavedChanges(false);
    toast({
      title: "Attendance Saved",
      description: "All attendance records have been updated successfully.",
    });
  };

  const getAttendanceStats = (attendance: boolean[]) => {
    const present = attendance.filter(Boolean).length;
    const total = attendance.length;
    return { present, total, percentage: ((present / total) * 100).toFixed(1) };
  };

  const daysInMonth = getDaysInMonth();
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  return (
    <Layout showBackground={false}>
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
        >
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              onClick={() => navigate('/admin/dashboard')}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gradient">Attendance Tracking</h1>
              <p className="text-muted-foreground">Mark and manage student attendance records</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button
              className="gradient-primary text-white hover:opacity-90"
              onClick={handleSave}
              disabled={!hasUnsavedChanges}
            >
              <Save className="h-4 w-4 mr-2" />
              Save Changes
              {hasUnsavedChanges && <span className="ml-1 w-2 h-2 bg-warning rounded-full" />}
            </Button>
          </div>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="gradient-card border-border/50">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4 items-end">
                <div>
                  <label className="text-sm font-medium mb-2 block">Select Month</label>
                  <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                    <SelectTrigger className="w-48">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="september">September 2024</SelectItem>
                      <SelectItem value="october">October 2024</SelectItem>
                      <SelectItem value="november">November 2024</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Select Branch/Class</label>
                  <Select value={selectedBranch} onValueChange={setSelectedBranch}>
                    <SelectTrigger className="w-48">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cs">Computer Science</SelectItem>
                      <SelectItem value="it">Information Technology</SelectItem>
                      <SelectItem value="ece">Electronics</SelectItem>
                      <SelectItem value="mech">Mechanical</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button className="gradient-secondary">
                  <SearchIcon className="h-4 w-4 mr-2" />
                  Search
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Attendance Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="gradient-card border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-primary" />
                Attendance Grid - {selectedMonth.charAt(0).toUpperCase() + selectedMonth.slice(1)}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <div className="min-w-[1200px]">
                  {/* Header Row */}
                  <div className="grid grid-cols-[200px_120px_repeat(31,40px)] gap-1 mb-2">
                    <div className="font-semibold p-2 bg-muted/50 rounded text-center">Student</div>
                    <div className="font-semibold p-2 bg-muted/50 rounded text-center">Stats</div>
                    {days.map(day => (
                      <div key={day} className="font-semibold p-2 bg-muted/50 rounded text-center text-xs">
                        {day}
                      </div>
                    ))}
                  </div>

                  {/* Student Rows */}
                  {attendanceData.map((student, studentIndex) => {
                    const stats = getAttendanceStats(student.attendance);
                    return (
                      <motion.div
                        key={student.studentId}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + studentIndex * 0.1 }}
                        className="grid grid-cols-[200px_120px_repeat(31,40px)] gap-1 mb-1 hover:bg-muted/30 p-1 rounded"
                      >
                        <div className="p-2 flex flex-col justify-center">
                          <div className="font-medium text-sm">{student.name}</div>
                          <div className="text-xs text-muted-foreground">{student.studentId}</div>
                        </div>
                        <div className="p-2 flex flex-col justify-center text-center">
                          <div className="text-sm font-medium">{stats.percentage}%</div>
                          <div className="text-xs text-muted-foreground">
                            {stats.present}/{stats.total}
                          </div>
                        </div>
                        {student.attendance.map((isPresent, dayIndex) => (
                          <div key={dayIndex} className="flex items-center justify-center p-1">
                            <button
                              onClick={() => toggleAttendance(studentIndex, dayIndex)}
                              className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 hover:scale-110 ${
                                isPresent
                                  ? 'bg-success border-success text-success-foreground'
                                  : 'bg-destructive/10 border-destructive text-destructive hover:bg-destructive/20'
                              }`}
                            >
                              {isPresent ? (
                                <CheckCircle className="w-3 h-3" />
                              ) : (
                                <XCircle className="w-3 h-3" />
                              )}
                            </button>
                          </div>
                        ))}
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Legend */}
              <div className="flex items-center justify-center gap-6 mt-6 p-4 bg-muted/30 rounded-lg">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-success" />
                  <span className="text-sm text-muted-foreground">Present</span>
                </div>
                <div className="flex items-center gap-2">
                  <XCircle className="w-4 h-4 text-destructive" />
                  <span className="text-sm text-muted-foreground">Absent</span>
                </div>
                <div className="text-sm text-muted-foreground">
                  Click on any day to toggle attendance status
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Summary Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="gradient-card border-border/50">
              <CardContent className="p-6 text-center">
                <Users className="h-8 w-8 text-primary mx-auto mb-2" />
                <div className="text-2xl font-bold">{attendanceData.length}</div>
                <div className="text-sm text-muted-foreground">Total Students</div>
              </CardContent>
            </Card>
            <Card className="gradient-card border-border/50">
              <CardContent className="p-6 text-center">
                <CheckCircle className="h-8 w-8 text-success mx-auto mb-2" />
                <div className="text-2xl font-bold">
                  {Math.round(attendanceData.reduce((acc, student) => {
                    const stats = getAttendanceStats(student.attendance);
                    return acc + parseFloat(stats.percentage);
                  }, 0) / attendanceData.length)}%
                </div>
                <div className="text-sm text-muted-foreground">Average Attendance</div>
              </CardContent>
            </Card>
            <Card className="gradient-card border-border/50">
              <CardContent className="p-6 text-center">
                <Calendar className="h-8 w-8 text-primary mx-auto mb-2" />
                <div className="text-2xl font-bold">{daysInMonth}</div>
                <div className="text-sm text-muted-foreground">Total Days</div>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}