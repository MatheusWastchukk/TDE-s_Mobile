import { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';

type Question = {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
};

const questions: Question[] = [
  {
    id: 1,
    question: "Qual linguagem é usada para desenvolvimento mobile multiplataforma?",
    options: ["Java", "C#", "Python", "JavaScript"],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "O que significa MAUI?",
    options: ["Mobile Application User Interface", "Multi-platform App UI", "Microsoft Application User Interface", "Mobile App User Integration"],
    correctAnswer: 1
  },
  {
    id: 3,
    question: "Qual é o padrão de arquitetura mais comum em aplicações MAUI?",
    options: ["MVC", "MVVM", "MVP", "Singleton Pattern"],
    correctAnswer: 1
  },
  {
    id: 4,
    question: "Qual elemento é usado para criar uma lista rolável de itens?",
    options: ["StackLayout", "Grid", "ListView", "ScrollView"],
    correctAnswer: 2
  },
  {
    id: 5,
    question: "Qual propriedade é usada para agrupar RadioButtons?",
    options: ["Group", "GroupName", "Name", "Tag"],
    correctAnswer: 1
  }
];

export default function QuizScreen() {
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>(new Array(5).fill(-1));
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);

  const handleAnswerSelect = (questionIndex: number, answerIndex: number) => {
    if (showResults) return;
    
    const newAnswers = [...selectedAnswers];
    newAnswers[questionIndex] = answerIndex;
    setSelectedAnswers(newAnswers);
  };

  const checkAnswers = () => {
    let correctCount = 0;
    questions.forEach((question, index) => {
      if (selectedAnswers[index] === question.correctAnswer) {
        correctCount++;
      }
    });
    
    setScore(correctCount);
    setShowResults(true);
  };

  const restartQuiz = () => {
    setSelectedAnswers(new Array(5).fill(-1));
    setShowResults(false);
    setScore(0);
  };

  const getFeedbackMessage = (percentage: number) => {
    if (percentage >= 90) return "🏆Excelente! Você domina .NET MAUI!";
    if (percentage >= 70) return "👍Muito bom! Continue estudando!";
    if (percentage >= 50) return "📚Bom trabalho! Há espaço para melhorar.";
    return "💪Continue estudando e pratique mais!";
  };

  const percentage = (score / questions.length) * 100;
  const allAnswered = selectedAnswers.every(answer => answer !== -1);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Quiz de Programação</Text>
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={true}>
        {questions.map((question, questionIndex) => (
          <View key={question.id} style={styles.questionCard}>
            <Text style={styles.questionText}>
              {questionIndex + 1}. {question.question}
            </Text>
            
            {question.options.map((option, optionIndex) => {
              const isSelected = selectedAnswers[questionIndex] === optionIndex;
              const isCorrect = optionIndex === question.correctAnswer;
              const isWrong = showResults && isSelected && !isCorrect;
              const showCorrect = showResults && isCorrect;
              
              const buttonStyle = {
                ...styles.optionButton,
                ...(showResults && showCorrect && styles.correctAnswer),
                ...(showResults && isWrong && styles.wrongAnswer),
                ...(!showResults && isSelected && styles.selectedAnswer),
              };
              
              const textStyle = {
                ...styles.optionText,
                ...(showResults && showCorrect && styles.correctText),
                ...(showResults && isWrong && styles.wrongText),
                ...(!showResults && isSelected && styles.selectedText),
              };
              
              return (
                <TouchableOpacity
                  key={optionIndex}
                  style={buttonStyle}
                  onPress={() => handleAnswerSelect(questionIndex, optionIndex)}
                >
                  <View style={styles.radioContainer}>
                    <View style={[
                      styles.radioButton,
                      isSelected && styles.radioButtonSelected,
                      showCorrect && styles.radioButtonCorrect,
                      isWrong && styles.radioButtonWrong
                    ]}>
                      {isSelected && (
                        <View style={[
                          styles.radioButtonInner,
                          showCorrect && styles.radioButtonInnerCorrect,
                          isWrong && styles.radioButtonInnerWrong
                        ]} />
                      )}
                    </View>
                    <Text style={textStyle}>{option}</Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        ))}
      </ScrollView>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.checkButton, !allAnswered && styles.disabledButton]}
          onPress={checkAnswers}
          disabled={!allAnswered}
        >
          <Text style={styles.checkButtonText}>Verificar Respostas</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.restartButton} onPress={restartQuiz}>
          <Text style={styles.restartButtonText}>Reiniciar Quiz</Text>
        </TouchableOpacity>
      </View>

      {showResults && (
        <View style={styles.scoreContainer}>
          <Text style={styles.scoreText}>
            Pontuação: {score}/{questions.length} ({percentage.toFixed(1)}%)
          </Text>
          <Text style={styles.feedbackText}>
            {getFeedbackMessage(percentage)}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    paddingTop: 50,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#007AFF',
    marginBottom: 20,
    paddingHorizontal: 16,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 16,
  },
  questionCard: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
  },
  questionText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#333',
  },
  optionButton: {
    marginBottom: 8,
  },
  selectedAnswer: {
    marginBottom: 8,
    backgroundColor: '#e6f0ff',
  },
  correctAnswer: {
    marginBottom: 8,
    backgroundColor: '#e6ffe6',
  },
  wrongAnswer: {
    marginBottom: 8,
    backgroundColor: '#ffe6e6',
  },
  radioContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#ccc',
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioButtonSelected: {
    borderColor: '#007AFF',
  },
  radioButtonCorrect: {
    borderColor: '#28a745',
  },
  radioButtonWrong: {
    borderColor: '#dc3545',
  },
  radioButtonInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#007AFF',
  },
  radioButtonInnerCorrect: {
    backgroundColor: '#28a745',
  },
  radioButtonInnerWrong: {
    backgroundColor: '#dc3545',
  },
  optionText: {
    fontSize: 14,
    color: '#333',
    flex: 1,
  },
  selectedText: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '500',
    flex: 1,
  },
  correctText: {
    fontSize: 14,
    color: '#28a745',
    fontWeight: '600',
    flex: 1,
  },
  wrongText: {
    fontSize: 14,
    color: '#dc3545',
    fontWeight: '500',
    flex: 1,
  },
  buttonContainer: {
    padding: 16,
    gap: 12,
  },
  checkButton: {
    backgroundColor: '#28a745',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  disabledButton: {
    backgroundColor: '#ccc',
  },
  checkButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  restartButton: {
    backgroundColor: '#ff9500',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  restartButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  scoreContainer: {
    backgroundColor: '#e6f0ff',
    margin: 16,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  scoreText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 8,
  },
  feedbackText: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
  },
});


