'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ChevronRight, ChevronLeft, RotateCcw, BookOpen, Languages } from 'lucide-react';
import { vocabulary, type Vocabulary } from '@/vocabulary';

const DutchFlashcards = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [masteredWords, setMasteredWords] = useState(new Set<string>());
  const [learningMode, setLearningMode] = useState<'dutch-to-english' | 'english-to-dutch'>('dutch-to-english');

  const categories = Object.keys(vocabulary);
  const currentWords = selectedCategory ? vocabulary[selectedCategory] : [];
  const currentCard = currentWords[currentIndex];

  const totalWords = Object.values(vocabulary).reduce((sum, words) => sum + words.length, 0);
  const progressPercent = (masteredWords.size / totalWords) * 100;

  const handleNext = () => {
    if (currentIndex < currentWords.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setShowAnswer(false);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setShowAnswer(false);
    }
  };

  const handleMastered = () => {
    const wordKey = `${selectedCategory}-${currentIndex}`;
    setMasteredWords(new Set([...masteredWords, wordKey]));
    handleNext();
  };

  const resetProgress = () => {
    setMasteredWords(new Set());
  };

  const toggleLearningMode = () => {
    setLearningMode(prev => prev === 'dutch-to-english' ? 'english-to-dutch' : 'dutch-to-english');
    setShowAnswer(false); // Reset answer when switching modes
  };

  const isWordMastered = () => {
    const wordKey = `${selectedCategory}-${currentIndex}`;
    return masteredWords.has(wordKey);
  };

  if (!selectedCategory) {
    return (
      <div className="h-screen bg-gradient-to-br from-orange-50 to-blue-50 flex flex-col">
        {/* Header - Fixed */}
        <div className="flex-shrink-0 p-2 sm:p-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-2 sm:mb-4">
              <div className="flex justify-center items-center gap-2 mb-2">
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-800">
                  Leer Nederlands 🇳🇱
                </h1>
                <Button
                  onClick={toggleLearningMode}
                  variant="outline"
                  size="sm"
                  className="text-xs flex items-center gap-1"
                >
                  <Languages className="w-3 h-3" />
                  {learningMode === 'dutch-to-english' ? 'NL→EN' : 'EN→NL'}
                </Button>
              </div>
              <p className="text-xs sm:text-sm text-gray-600">
                {learningMode === 'dutch-to-english' 
                  ? '1000 meest gebruikte woorden (Nederlands → Engels)' 
                  : '1000 most used words (English → Dutch)'
                }
              </p>
              <div className="mt-1 sm:mt-2">
                <Progress value={progressPercent} className="h-1.5 sm:h-2" />
                <p className="text-xs text-gray-600 mt-1">
                  {masteredWords.size} van {totalWords} woorden beheerst
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Categories - Scrollable */}
        <div className="flex-1 overflow-y-auto px-2 sm:px-4 pb-2 min-h-0">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 sm:gap-3">
              {categories.map((category) => {
                const categoryWords = vocabulary[category as keyof Vocabulary];
                const masteredCount = categoryWords.filter((_, idx) => 
                  masteredWords.has(`${category}-${idx}`)
                ).length;
                
                return (
                  <Card
                    key={category}
                    className="cursor-pointer hover:shadow-lg transition-shadow"
                    onClick={() => {
                      setSelectedCategory(category);
                      setCurrentIndex(0);
                      setShowAnswer(false);
                    }}
                  >
                    <CardHeader className="pb-1 p-3 sm:p-4">
                      <CardTitle className="flex items-center justify-between text-xs sm:text-sm">
                        <span className="truncate">{category}</span>
                        <BookOpen className="w-3 h-3 sm:w-4 sm:h-4 text-orange-500 flex-shrink-0" />
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0 p-3 sm:p-4">
                      <p className="text-xs text-gray-600 mb-1">
                        {categoryWords.length} woorden
                      </p>
                      <Progress 
                        value={(masteredCount / categoryWords.length) * 100} 
                        className="h-1"
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        {masteredCount} beheerst
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {masteredWords.size > 0 && (
              <div className="text-center mt-3 sm:mt-4">
                <Button onClick={resetProgress} variant="outline" size="sm" className="text-xs">
                  <RotateCcw className="w-3 h-3 mr-1" />
                  Reset Voortgang
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-gradient-to-br from-orange-50 to-blue-50 flex flex-col">
      {/* Header - Fixed */}
      <div className="flex-shrink-0 p-2 sm:p-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-1 sm:mb-2">
            <Button
              onClick={() => setSelectedCategory(null)}
              variant="ghost"
              className="text-xs sm:text-sm"
            >
              ← Terug
            </Button>
            <Button
              onClick={toggleLearningMode}
              variant="outline"
              size="sm"
              className="text-xs flex items-center gap-1"
            >
              <Languages className="w-3 h-3" />
              {learningMode === 'dutch-to-english' ? 'NL→EN' : 'EN→NL'}
            </Button>
          </div>
          <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-800 truncate">{selectedCategory}</h2>
          <p className="text-xs sm:text-sm text-gray-600">
            Woord {currentIndex + 1} van {currentWords.length}
          </p>
        </div>
      </div>

      {/* Main Content - Flexible */}
      <div className="flex-1 flex flex-col px-2 sm:px-4 pb-2 min-h-0">
        <div className="max-w-4xl mx-auto flex-1 flex flex-col min-h-0">
          {/* Flashcard - Takes available space */}
          <div className="flex-1 flex flex-col min-h-0 mb-2 sm:mb-3">
            <Card className="flex-1 flex flex-col min-h-0">
              <CardContent className="flex-1 flex flex-col justify-center p-2 sm:p-4 lg:p-6 min-h-0">
                <div className="text-center space-y-2 sm:space-y-3 max-h-full overflow-y-auto">
                  {/* Word */}
                  <div className="flex-shrink-0">
                    <h3 className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-bold text-gray-800 mb-1 sm:mb-2 break-words leading-tight">
                      {learningMode === 'dutch-to-english' ? currentCard.word : currentCard.translation}
                    </h3>
                    {isWordMastered() && (
                      <span className="inline-block bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">
                        ✓ Beheerst
                      </span>
                    )}
                  </div>

                  {/* Sentence */}
                  <div className="flex-shrink-0 border-t border-gray-200 pt-2 sm:pt-3">
                    <p className="text-xs sm:text-sm lg:text-base text-gray-700 italic break-words leading-relaxed">
                      {learningMode === 'dutch-to-english' ? currentCard.sentence : currentCard.sentenceEn}
                    </p>
                  </div>

                  {/* Answer Section */}
                  {showAnswer ? (
                    <div className="flex-shrink-0 space-y-2 animate-in fade-in duration-300">
                      <div className="bg-blue-50 p-2 sm:p-3 rounded-lg">
                        <p className="text-xs sm:text-sm font-semibold text-blue-900 break-words">
                          {learningMode === 'dutch-to-english' ? currentCard.translation : currentCard.word}
                        </p>
                      </div>
                      <div className="bg-gray-50 p-2 sm:p-3 rounded-lg">
                        <p className="text-xs sm:text-sm text-gray-700 break-words">
                          {learningMode === 'dutch-to-english' ? currentCard.sentenceEn : currentCard.sentence}
                        </p>
                      </div>
                      {!isWordMastered() && (
                        <Button
                          onClick={handleMastered}
                          className="bg-green-600 hover:bg-green-700 text-xs"
                          size="sm"
                        >
                          Ik beheers dit woord ✓
                        </Button>
                      )}
                    </div>
                  ) : (
                    <div className="flex-shrink-0">
                      <Button
                        onClick={() => setShowAnswer(true)}
                        size="sm"
                        className="bg-orange-500 hover:bg-orange-600 text-xs sm:text-sm"
                      >
                        Toon antwoord
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Navigation - Fixed at bottom */}
          <div className="flex-shrink-0 space-y-2">
            <div className="flex justify-between">
              <Button
                onClick={handlePrevious}
                disabled={currentIndex === 0}
                variant="outline"
                size="sm"
                className="text-xs"
              >
                <ChevronLeft className="w-3 h-3 mr-1" />
                Vorige
              </Button>
              <Button
                onClick={handleNext}
                disabled={currentIndex === currentWords.length - 1}
                variant="outline"
                size="sm"
                className="text-xs"
              >
                Volgende
                <ChevronRight className="w-3 h-3 ml-1" />
              </Button>
            </div>
            <Progress 
              value={((currentIndex + 1) / currentWords.length) * 100} 
              className="h-1"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DutchFlashcards;