
import { FAQ, comprehensiveFAQs, categoryKeywords, responseTemplates } from './ChatbotKnowledge';

export interface MatchResult {
  faq: FAQ;
  score: number;
  confidence: 'high' | 'medium' | 'low';
}

export class ChatbotMatcher {
  private stopWords = new Set(['a', 'an', 'and', 'are', 'as', 'at', 'be', 'by', 'for', 'from', 'has', 'he', 'in', 'is', 'it', 'its', 'of', 'on', 'that', 'the', 'to', 'was', 'were', 'will', 'with', 'can', 'do', 'does', 'how', 'what', 'when', 'where', 'who', 'why']);

  private preprocessText(text: string): string[] {
    return text.toLowerCase()
      .replace(/[^\w\s]/g, ' ')
      .split(/\s+/)
      .filter(word => word.length > 2 && !this.stopWords.has(word));
  }

  private calculateSemanticScore(userWords: string[], faq: FAQ): number {
    let score = 0;
    const faqWords = this.preprocessText(faq.question + ' ' + faq.keywords.join(' '));
    
    // Direct word matches
    for (const userWord of userWords) {
      if (faqWords.includes(userWord)) {
        score += 2;
      }
      
      // Partial matches for longer words
      if (userWord.length > 4) {
        for (const faqWord of faqWords) {
          if (faqWord.includes(userWord) || userWord.includes(faqWord)) {
            score += 1;
          }
        }
      }
    }

    // Keyword matches (higher weight)
    for (const keyword of faq.keywords) {
      for (const userWord of userWords) {
        if (keyword.includes(userWord) || userWord.includes(keyword)) {
          score += 3;
        }
      }
    }

    // Priority boost
    score += (faq.priority || 1) * 0.5;

    return score;
  }

  private determineCategory(userWords: string[]): string {
    const categoryScores: { [key: string]: number } = {};
    
    for (const [category, keywords] of Object.entries(categoryKeywords)) {
      categoryScores[category] = 0;
      
      for (const keyword of keywords) {
        for (const userWord of userWords) {
          if (keyword.includes(userWord) || userWord.includes(keyword)) {
            categoryScores[category] += 1;
          }
        }
      }
    }

    return Object.entries(categoryScores)
      .sort(([,a], [,b]) => b - a)[0]?.[0] || 'general';
  }

  public findBestMatch(userMessage: string): MatchResult | null {
    const userWords = this.preprocessText(userMessage);
    if (userWords.length === 0) return null;

    const likelyCategory = this.determineCategory(userWords);
    const matches: MatchResult[] = [];

    for (const faq of comprehensiveFAQs) {
      const score = this.calculateSemanticScore(userWords, faq);
      
      // Boost score if in likely category
      const finalScore = faq.category === likelyCategory ? score * 1.3 : score;
      
      if (finalScore > 1) {
        let confidence: 'high' | 'medium' | 'low' = 'low';
        if (finalScore > 8) confidence = 'high';
        else if (finalScore > 4) confidence = 'medium';
        
        matches.push({ faq, score: finalScore, confidence });
      }
    }

    // Sort by score and return best match
    matches.sort((a, b) => b.score - a.score);
    return matches[0] || null;
  }

  public generateContextualResponse(userMessage: string): string {
    const userWords = this.preprocessText(userMessage);
    
    // Handle greetings
    if (userWords.some(word => ['hello', 'hi', 'hey', 'good', 'morning', 'afternoon', 'evening'].includes(word))) {
      return responseTemplates.greeting;
    }

    // Handle thank you
    if (userWords.some(word => ['thank', 'thanks', 'appreciate'].includes(word))) {
      return "You're welcome! Is there anything else about our coding programs you'd like to know?";
    }

    // Try to find best match
    const match = this.findBestMatch(userMessage);
    
    if (match) {
      if (match.confidence === 'high') {
        return match.faq.answer;
      } else if (match.confidence === 'medium') {
        return `${match.faq.answer}\n\nWould you like more specific information about this topic?`;
      } else {
        return `${match.faq.answer}\n\n${responseTemplates.contactRedirect}`;
      }
    }

    // Category-based fallbacks
    const likelyCategory = this.determineCategory(userWords);
    
    switch (likelyCategory) {
      case 'programs':
        return "We offer comprehensive coding programs for children ages 6-17, including Kids Coding with Scratch, Teen Programming with Python and JavaScript, Web Development, Mobile App Development, and Game Development. Each program is designed to be age-appropriate and engaging. Would you like details about a specific program?";
      
      case 'pricing':
        return "Our programs are competitively priced with flexible payment options. We offer early bird discounts, sibling discounts, and scholarship opportunities. For specific pricing details tailored to your needs, please contact us at johnomaji9@gmail.com or +2349028139361.";
      
      case 'enrollment':
        return "Enrollment is easy! Simply fill out our application form, schedule a consultation call, choose your preferred program and schedule, and complete payment. We offer rolling admissions throughout the year. Contact us to get started!";
      
      case 'format':
        return "We offer both in-person classes at our Kurudu campus in Abuja and live online sessions with real-time interaction. Class sizes are kept small (8-12 students) for personalized attention. We have flexible scheduling including weekday evenings and weekend options.";
      
      default:
        return responseTemplates.fallback;
    }
  }
}
