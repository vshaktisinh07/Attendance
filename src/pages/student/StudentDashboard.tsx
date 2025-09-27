import { motion } from "framer-motion";
import { DashboardCard } from "@/components/ui/dashboard-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Calendar,
  TrendingUp,
  Clock,
  Award,
  LogOut,
  User,
  GraduationCap
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import { useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";

// Mock student data
const studentData = {
  name: "Alice Johnson",
  id: "STU001",
  branch: "Computer Science",
  semester: "6th Semester"
};

// Mock attendance data
const monthlyData = [
  { day: "Week 1", attendance: 95 },
  { day: "Week 2", attendance: 87 },
  { day: "Week 3", attendance: 92 },
  { day: "Week 4", attendance: 89 },
];

const dailyData = [
  { date: "15", present: true },
  { date: "16", present: true },
  { date: "17", present: false },
  { date: "18", present: true },
  { date: "19", present: true },
  { date: "22", present: true },
  { date: "23", present: false },
  { date: "24", present: true },
  { date: "25", present: true },
  { date: "26", present: true },
];

export default function StudentDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/student/login');
  };

  const totalDays = 25;
  const presentDays = 22;
  const absentDays = totalDays - presentDays;
  const attendancePercentage = ((presentDays / totalDays) * 100).toFixed(1);

  return (
    <Layout showBackground={false}>
      <div className="space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
        >
          <div className="flex items-center gap-4">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="w-16 h-16 gradient-success rounded-full flex items-center justify-center"
            >
              <GraduationCap className="h-8 w-8 text-white" />
            </motion.div>
            <div>
              <h1 className="text-3xl font-bold text-gradient">
                Welcome back, {studentData.name}!
              </h1>
              <p className="text-muted-foreground">
                {studentData.id} • {studentData.branch} • {studentData.semester}
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" size="icon">
              <User className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" onClick={handleLogout}>
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: "Days Present",
              value: presentDays.toString(),
              description: "This month",
              icon: Calendar,
              trend: "up" as const,
              gradient: true
            },
            {
              title: "Days Absent",
              value: absentDays.toString(),
              description: "This month", 
              icon: Clock,
              trend: "neutral" as const,
              gradient: false
            },
            {
              title: "Attendance Rate",
              value: `${attendancePercentage}%`,
              description: "+2.1% vs last month",
              icon: TrendingUp,
              trend: "up" as const,
              gradient: true
            },
            {
              title: "Achievement",
              value: attendancePercentage >= "90" ? "Excellent" : "Good",
              description: "Keep it up!",
              icon: Award,
              trend: "up" as const,
              gradient: false
            }
          ].map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
            >
              <DashboardCard {...card} />
            </motion.div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Weekly Trend */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
          >
            <Card className="gradient-card border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  Weekly Attendance Trend
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis 
                      dataKey="day" 
                      className="text-muted-foreground"
                    />
                    <YAxis 
                      className="text-muted-foreground"
                      domain={[0, 100]}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="attendance"
                      stroke="hsl(var(--primary))"
                      strokeWidth={3}
                      dot={{ fill: "hsl(var(--primary))", strokeWidth: 2, r: 4 }}
                      activeDot={{ r: 6, stroke: "hsl(var(--primary))", strokeWidth: 2 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>

          {/* Daily Status */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9 }}
          >
            <Card className="gradient-card border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  Recent Daily Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {dailyData.slice(-10).map((day, index) => (
                    <motion.div
                      key={day.date}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1 + index * 0.05 }}
                      className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="text-sm font-medium">Sept {day.date}</div>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                        day.present 
                          ? 'bg-success/20 text-success' 
                          : 'bg-destructive/20 text-destructive'
                      }`}>
                        {day.present ? 'Present' : 'Absent'}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Performance Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
        >
          <Card className="gradient-card border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5 text-primary" />
                Performance Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center p-6 bg-success/10 rounded-lg">
                  <div className="text-3xl font-bold text-success mb-2">{attendancePercentage}%</div>
                  <div className="text-sm text-muted-foreground">Current Month</div>
                </div>
                <div className="text-center p-6 bg-primary/10 rounded-lg">
                  <div className="text-3xl font-bold text-primary mb-2">92.5%</div>
                  <div className="text-sm text-muted-foreground">Overall Average</div>
                </div>
                <div className="text-center p-6 bg-warning/10 rounded-lg">
                  <div className="text-3xl font-bold text-warning mb-2">3</div>
                  <div className="text-sm text-muted-foreground">Days to 95% Goal</div>
                </div>
              </div>
              <div className="mt-6 p-4 bg-muted/30 rounded-lg">
                <h4 className="font-semibold mb-2 text-center">Attendance Goal Progress</h4>
                <div className="w-full bg-muted rounded-full h-3">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${attendancePercentage}%` }}
                    transition={{ delay: 1.5, duration: 1 }}
                    className="bg-gradient-to-r from-success to-primary h-3 rounded-full"
                  />
                </div>
                <div className="flex justify-between text-sm text-muted-foreground mt-2">
                  <span>0%</span>
                  <span className="font-medium">{attendancePercentage}% Current</span>
                  <span>100%</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </Layout>
  );
}