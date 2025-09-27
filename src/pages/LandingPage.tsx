import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GraduationCap, Shield, Users, BarChart3 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <Layout showBackground={true}>
      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-6xl font-bold text-gradient mb-6">
            Enterprise Student Attendance Portal
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            A comprehensive solution for managing student attendance with powerful admin tools 
            and personalized student dashboards. Built for modern educational institutions.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {[
            { icon: Users, title: "Student Management", desc: "Comprehensive student profiles and data management" },
            { icon: BarChart3, title: "Analytics", desc: "Real-time attendance tracking and reporting" },
            { icon: Shield, title: "Secure Access", desc: "Role-based authentication and permissions" },
            { icon: GraduationCap, title: "Educational Focus", desc: "Designed specifically for academic institutions" },
          ].map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
            >
              <Card className="gradient-card border-border/50 hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <feature.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Portal Access Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto"
        >
          {/* Admin Portal */}
          <Card className="gradient-card border-border/50 hover:shadow-xl transition-all duration-300 group">
            <CardHeader className="text-center pb-4">
              <div className="mx-auto w-16 h-16 gradient-primary rounded-full flex items-center justify-center mb-4 group-hover:shadow-glow transition-all duration-300">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-2xl">Admin Portal</CardTitle>
              <CardDescription className="text-base">
                Complete administrative control over student records, attendance tracking, and analytics
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-primary rounded-full mr-3" />
                  Manage student database
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-primary rounded-full mr-3" />
                  Track attendance records
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-primary rounded-full mr-3" />
                  Generate comprehensive reports
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-primary rounded-full mr-3" />
                  Advanced analytics dashboard
                </li>
              </ul>
              <Button 
                className="w-full gradient-primary text-white hover:opacity-90 transition-opacity"
                size="lg"
                onClick={() => navigate('/admin/login')}
              >
                Access Admin Portal
              </Button>
            </CardContent>
          </Card>

          {/* Student Portal */}
          <Card className="gradient-card border-border/50 hover:shadow-xl transition-all duration-300 group">
            <CardHeader className="text-center pb-4">
              <div className="mx-auto w-16 h-16 gradient-success rounded-full flex items-center justify-center mb-4 group-hover:shadow-glow transition-all duration-300">
                <GraduationCap className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-2xl">Student Portal</CardTitle>
              <CardDescription className="text-base">
                Personal attendance dashboard with detailed insights and progress tracking
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-success rounded-full mr-3" />
                  View personal attendance
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-success rounded-full mr-3" />
                  Track attendance trends
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-success rounded-full mr-3" />
                  Monthly progress reports
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-success rounded-full mr-3" />
                  Interactive visualizations
                </li>
              </ul>
              <Button 
                className="w-full bg-success hover:bg-success/90 text-success-foreground transition-colors"
                size="lg"
                onClick={() => navigate('/student/login')}
              >
                Access Student Portal
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="text-center mt-16 p-8 rounded-lg border border-border/50"
        >
          <h3 className="text-2xl font-semibold mb-4 text-gradient">
            Ready to Get Started?
          </h3>
          <p className="text-muted-foreground mb-6">
            Connect your Supabase backend to enable full functionality including authentication, 
            database management, and real-time features.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="outline" size="lg">
              View Documentation
            </Button>
            <Button className="gradient-primary text-white" size="lg">
              Connect Supabase
            </Button>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}