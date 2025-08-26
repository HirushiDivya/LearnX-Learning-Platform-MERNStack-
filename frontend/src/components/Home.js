import React from "react";
import { motion } from 'framer-motion';

import { Link } from "react-router-dom";
import { Button } from "./UI/Button";
import { Card, CardContent, CardTitle } from "../components/UI/Card";
import { AnimatedDiv } from "../components/UI/AnimatedDiv"; 

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">
      {/* Header */}
      <motion.h1
        className="text-4xl font-bold text-gray-800 mb-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Course & Lesson Management
      </motion.h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
          className="w-72"
        >
          <Card>
            <CardTitle>Manage Courses</CardTitle>
            <CardContent>
              Add, edit, and delete courses effortlessly.
            </CardContent>
            <Link to="/all-course">
              <Button variant="primary" className="w-full">
                Go to Courses
              </Button>
            </Link>
          </Card>
        </motion.div>

        {/* Lessons Section */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
          className="w-72"
        >
          <Card>
            <CardTitle>Manage Lessons</CardTitle>
            <CardContent>
              Organize lesson content and track progress.
            </CardContent>
            <Link to="/lessons">
              <Button variant="primary" className="w-full">
                Go to Lessons
              </Button>
            </Link>
          </Card>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
          className="w-72"
        >
          <Card>
            <CardTitle>Analytics & Reports</CardTitle>
            <CardContent>
              View student progress and course insights.
            </CardContent>
            <Link to="/analytics">
              <Button variant="primary" className="w-full">
                View Reports
              </Button>
            </Link>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
