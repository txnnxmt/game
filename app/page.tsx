"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { generateProblem, type Problem, type Difficulty } from "@/lib/problem-generator"

export default function CalculusGame() {
  const [problem, setProblem] = useState<Problem | null>(null)
  const [userAnswer, setUserAnswer] = useState("")
  const [showSolution, setShowSolution] = useState(false)
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)
  const [score, setScore] = useState(0)
  const [totalProblems, setTotalProblems] = useState(0)
  const [timeElapsed, setTimeElapsed] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [difficulty, setDifficulty] = useState<Difficulty>("medium")

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isPlaying && !showSolution) {
      interval = setInterval(() => {
        setTimeElapsed((prev) => prev + 1)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isPlaying, showSolution])

  const startGame = () => {
    setIsPlaying(true)
    setScore(0)
    setTotalProblems(0)
    setTimeElapsed(0)
    loadNewProblem()
  }

  const backToMenu = () => {
    setIsPlaying(false)
    setProblem(null)
    setUserAnswer("")
    setShowSolution(false)
    setIsCorrect(null)
    setScore(0)
    setTotalProblems(0)
    setTimeElapsed(0)
  }

  const loadNewProblem = () => {
    const newProblem = generateProblem(difficulty)
    setProblem(newProblem)
    setUserAnswer("")
    setShowSolution(false)
    setIsCorrect(null)
  }

  const checkAnswer = () => {
    if (!problem || !userAnswer.trim()) return

    const normalizedUserAnswer = userAnswer.trim().toLowerCase().replace(/\s+/g, "")
    const normalizedCorrectAnswer = problem.answer.toLowerCase().replace(/\s+/g, "")

    const correct = normalizedUserAnswer === normalizedCorrectAnswer
    setIsCorrect(correct)
    setShowSolution(true)
    setTotalProblems((prev) => prev + 1)

    if (correct) {
      setScore((prev) => prev + 1)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !showSolution) {
      checkAnswer()
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  if (!isPlaying) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <Card className="max-w-2xl w-full p-8 md:p-12 bg-card border-border">
          <div className="text-center space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground text-balance">เกมแคลคูลัส</h1>
            <p className="text-lg md:text-xl text-muted-foreground text-pretty">ทดสอบความเร็วในการหาอนุพันธ์และอินทิกรัล</p>
            <div className="pt-6 space-y-4">
              <p className="text-sm font-semibold text-foreground">เลือกระดับความยาก:</p>
              <div className="grid grid-cols-3 gap-3 justify-center max-w-md mx-auto">
                <Button
                  variant={difficulty === "easy" ? "default" : "outline"}
                  onClick={() => setDifficulty("easy")}
                  className={`text-base px-6 ${
                    difficulty === "easy"
                      ? "bg-primary text-primary-foreground"
                      : "border-border text-foreground hover:bg-muted"
                  }`}
                >
                  ง่าย
                </Button>
                <Button
                  variant={difficulty === "medium" ? "default" : "outline"}
                  onClick={() => setDifficulty("medium")}
                  className={`text-base px-6 ${
                    difficulty === "medium"
                      ? "bg-primary text-primary-foreground"
                      : "border-border text-foreground hover:bg-muted"
                  }`}
                >
                  ปานกลาง
                </Button>
                <Button
                  variant={difficulty === "hard" ? "default" : "outline"}
                  onClick={() => setDifficulty("hard")}
                  className={`text-base px-6 ${
                    difficulty === "hard"
                      ? "bg-primary text-primary-foreground"
                      : "border-border text-foreground hover:bg-muted"
                  }`}
                >
                  ยาก
                </Button>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button
                size="lg"
                onClick={startGame}
                className="text-lg px-8 bg-primary text-primary-foreground hover:bg-primary/90"
              >
                เริ่มเกม
              </Button>
            </div>
            <div className="pt-8 space-y-3 text-muted-foreground">
              <p className="text-sm">โจทย์ 2 ประเภท: อนุพันธ์ (Differentiation) และอินทิกรัล (Integration)</p>
              <p className="text-sm">พิมพ์คำตอบให้เร็วที่สุด</p>
              <p className="text-sm">รับเฉลยพร้อมวิธีทำทันที</p>
            </div>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header Stats */}
        <div className="flex flex-wrap gap-4 justify-between items-center">
          <div className="flex gap-4">
            <Badge variant="secondary" className="text-lg px-4 py-2 bg-secondary text-secondary-foreground">
              คะแนน: {score}/{totalProblems}
            </Badge>
            <Badge variant="outline" className="text-lg px-4 py-2 border-border text-foreground">
              ⏱️ {formatTime(timeElapsed)}
            </Badge>
            <Badge variant="outline" className="text-lg px-4 py-2 border-border text-foreground">
              {difficulty === "easy" ? "ง่าย" : difficulty === "medium" ? "ปานกลาง" : "ยาก"}
            </Badge>
          </div>
          {/* Buttons for restart and back to menu */}
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={backToMenu}
              className="border-border text-foreground hover:bg-muted bg-transparent"
            >
              เปลี่ยนระดับ
            </Button>
            <Button
              variant="outline"
              onClick={startGame}
              className="border-border text-foreground hover:bg-muted bg-transparent"
            >
              เริ่มใหม่
            </Button>
          </div>
        </div>

        {/* Problem Card */}
        {problem && (
          <Card className="p-8 md:p-12 bg-card border-border">
            <div className="space-y-8">
              <div className="flex items-center gap-3">
                <Badge
                  className={`text-sm px-3 py-1 ${
                    problem.type === "derivative"
                      ? "bg-primary text-primary-foreground"
                      : "bg-accent text-accent-foreground"
                  }`}
                >
                  {problem.type === "derivative" ? "📐 อนุพันธ์" : "∫ อินทิกรัล"}
                </Badge>
                <span className="text-sm text-muted-foreground">ข้อที่ {totalProblems + 1}</span>
              </div>

              <div className="text-center py-8">
                <p className="text-3xl md:text-5xl font-bold text-foreground font-mono">{problem.question}</p>
              </div>

              {!showSolution ? (
                <div className="space-y-4">
                  <Input
                    type="text"
                    placeholder="พิมพ์คำตอบ (เช่น 2x, x^2+1, 3x^2+2x)"
                    value={userAnswer}
                    onChange={(e) => setUserAnswer(e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="text-xl p-6 bg-input border-border text-foreground placeholder:text-muted-foreground"
                    autoFocus
                  />
                  <Button
                    onClick={checkAnswer}
                    className="w-full text-lg py-6 bg-primary text-primary-foreground hover:bg-primary/90"
                    disabled={!userAnswer.trim()}
                  >
                    ตรวจคำตอบ
                  </Button>
                </div>
              ) : (
                <div className="space-y-6">
                  <div
                    className={`p-6 rounded-lg ${
                      isCorrect
                        ? "bg-accent/20 border-2 border-accent"
                        : "bg-destructive/20 border-2 border-destructive"
                    }`}
                  >
                    <p className={`text-2xl font-bold text-center ${isCorrect ? "text-accent" : "text-destructive"}`}>
                      {isCorrect ? "✅ ถูกต้อง!" : "❌ ผิด"}
                    </p>
                  </div>

                  <div className="space-y-4 p-6 bg-muted rounded-lg">
                    <div>
                      <p className="text-sm text-muted-foreground mb-2">คำตอบของคุณ:</p>
                      <p className="text-xl font-mono text-foreground">{userAnswer || "-"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-2">คำตอบที่ถูกต้อง:</p>
                      <p className="text-xl font-mono font-bold text-primary">{problem.answer}</p>
                    </div>
                  </div>

                  <div className="space-y-3 p-6 bg-secondary rounded-lg">
                    <p className="font-bold text-lg text-secondary-foreground">วิธีทำ:</p>
                    {problem.solution.map((step, index) => (
                      <p key={index} className="text-secondary-foreground leading-relaxed">
                        {index + 1}. {step}
                      </p>
                    ))}
                  </div>

                  <Button
                    onClick={loadNewProblem}
                    className="w-full text-lg py-6 bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    โจทย์ข้อถัดไป →
                  </Button>
                </div>
              )}
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}
