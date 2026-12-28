
function generateAnswer(question, documentText) {

    if (!documentText || !documentText.trim()) {
        return "No document text is available.";
    }

    if (!question || !question.trim()) {
        return "Please enter a question.";
    }

    // Clean extracted document text
    const text = documentText
        .replace(/Downloaded from KTUNOTES\.LIVE/gi, "")
        .replace(/\s+/g, " ")
        .trim();

    const lowerQuestion = question.toLowerCase();

    // Common words to ignore
    const stopWords = [
        "the", "is", "are", "was", "were",
        "what", "why", "how", "when", "where",
        "which", "who", "a", "an", "and",
        "or", "of", "to", "in", "on", "for",
        "with", "from", "by", "it", "this",
        "that", "explain", "describe", "tell",
        "me", "please", "can", "you", "about",
        "does", "do", "did", "has", "have",
        "had", "its", "their", "these", "those",
        "define", "discuss", "write", "give"
    ];

    // Extract useful keywords
    function getKeywords(value) {

        return value
            .toLowerCase()
            .replace(/[^a-z0-9\s]/g, " ")
            .split(/\s+/)
            .filter(word =>
                word.length > 2 &&
                !stopWords.includes(word)
            );

    }

    const questionKeywords = getKeywords(question);

    // Handle summary requests
    const sentences = text
        .split(/(?<=[.!?])\s+/)
        .map(sentence => sentence.trim())
        .filter(sentence => sentence.length > 20);

    if (
        lowerQuestion.includes("summarize") ||
        lowerQuestion.includes("summary")
    ) {

        return (
            "Document Summary:\n\n" +
            sentences.slice(0, 10).join("\n\n")
        );

    }

    // Handle main topics requests
    if (
        lowerQuestion.includes("main topics") ||
        lowerQuestion.includes("key topics")
    ) {

        return (
            "Main Topics from Your Document:\n\n" +
            sentences.slice(0, 8)
                .map((sentence, index) =>
                    `${index + 1}. ${sentence}`
                )
                .join("\n\n")
        );

    }

    // Find relevant sentences
    const scoredSentences = sentences.map((sentence, index) => {

        const words = getKeywords(sentence);

        let score = 0;

        questionKeywords.forEach(keyword => {

            if (words.includes(keyword)) {
                score += 1;
            }

        });

        return {
            sentence,
            index,
            score
        };

    });

    // Sort by relevance
    scoredSentences.sort((a, b) => b.score - a.score);

    // Get the best matching sentence
    const bestMatch = scoredSentences[0];

    if (!bestMatch || bestMatch.score === 0) {

        return (
            "I couldn't find this information in your document."
        );

    }

    // Check whether the best match is relevant enough
    const matchPercentage =
        bestMatch.score / Math.max(questionKeywords.length, 1);

    if (matchPercentage < 0.3) {

        return (
            "I couldn't find enough relevant information " +
            "in your document to answer this question."
        );

    }

    // Include nearby sentences only when they are
    // relevant to the same question
    const relatedSentences = scoredSentences
        .filter(item =>
            item.score >= bestMatch.score * 0.8
        )
        .sort((a, b) => a.index - b.index);

    // Select a maximum of two relevant sentences
    const answer = relatedSentences
        .slice(0, 2)
        .map(item => item.sentence);

    return (
        "Based on your document:\n\n" +
        answer.join("\n\n")
    );

}

module.exports = generateAnswer;
