import { StyleSheet, Text, View, TouchableOpacity,} from "react-native"

type Question = {
    question: string;
    options: string[];
    correctAnswer: string;
};

type QuizScreenProps = {
    currentQuestion: Question;
    selectedOption: string | null;
    isOptionsDisabled: boolean;
    onOptionPress: (option: string) => void;
    onNextQuestion: () => void;
    timer: number; 
    score: number;
    highScore: number;
};

export default function QuizScreen({
    currentQuestion,
    selectedOption,
    isOptionsDisabled,
    onOptionPress,
    onNextQuestion,
    timer, 
    score,
    highScore
}: QuizScreenProps) {

    const getOptionStyle = (option: string) => {
        if (selectedOption) {
            const isCorrect = option === currentQuestion.correctAnswer;
            if (isCorrect) {
                return styles.correctOption;
            }
            if (option === selectedOption && !isCorrect) {
                return styles.incorrectOption;
            }
        }
        return {};
    };

    return (
        <View style={styles.container}>

            <View style={styles.scoreAndTimerContainer}>

                <View style={styles.scoreStyle}>

                    <View style={styles.scoreContainer}>
                        <Text style={styles.scoreText}>Pontuação:{score}</Text>
                    </View>
                    <View style={styles.highScoreContainer}>
                        <Text style={styles.highScoreText}>Recorde: {highScore}</Text>
                    </View>
                </View>
                <View style={styles.timerContainer}>
                    <Text style={styles.timerText}>Tempo: {timer}s</Text>
                </View>
            </View>

            <View style={styles.questionContainer}>
                <Text style={styles.questionText}>{currentQuestion.question}</Text>
            </View>

            <View style={styles.optionsContainer}>
                {currentQuestion.options.map((option) => (
                    <TouchableOpacity
                        key={option}
                        style={[styles.option, getOptionStyle(option)]}
                        onPress={() => onOptionPress(option)}
                        disabled={isOptionsDisabled}
                    >
                        <Text style={styles.optionText}>{option}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            {/* Mostramos a mensagem de tempo esgotado */}
            {selectedOption === 'timeout' && (
                <View style={styles.timeoutMessage}>
                    <Text style={styles.timeoutText}>O tempo acabou!</Text>
                </View>
            )}

            {selectedOption && (
                <TouchableOpacity style={styles.nextButton} onPress={onNextQuestion}>
                    <Text style={styles.nextButtonText}>Próxima Pergunta</Text>
                </TouchableOpacity>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#ADD8E6',
        padding: 16,
        paddingVertical: 60
    },
    scoreAndTimerContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 8,
        borderRadius: 8,
        gap: 5,
        marginBottom: 10
    },
    scoreStyle: {
        flex: 1,
        flexDirection:'row',
        gap: 4
    },
    scoreContainer: {
        alignSelf: 'flex-start',
        padding: 8,
        borderRadius: 8,
        backgroundColor: '#CFD8DC',
    },
    scoreText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#374747', // Um cinza um pouco mais escuro para o score
    },
    highScoreContainer: { // Novo container para a maior pontuação
        alignSelf: 'flex-start',
        padding: 8,
        borderRadius: 8,
        backgroundColor: '#B0BEC5', // Um tom de cinza mais claro para o recorde
    },
    timerContainer: {
        alignSelf: 'flex-end',
        padding: 8,
        borderRadius: 8,
        backgroundColor: '#FFEBEE',
        marginBottom: 10
    },
    timerText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#D32F2F',
    },
    highScoreText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#374747', // Mesmo cinza escuro para o texto
    },
    questionContainer: {
        flex: 1,
        backgroundColor: '#ffffffff',
        borderRadius: 12,
        padding: 16,
        justifyContent: 'center',
        marginBottom: 20,
    },
    questionText: {
        fontSize: 20,
        fontWeight: 'bold',
        textAlign: 'center'
    },
    optionsContainer: {
        flex: 1,
        justifyContent: 'space-around',
        gap: 4,

    },
    option: {
        backgroundColor: '#ffffff',
        padding: 16,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#e0e0e0'
    },
    optionText: {
        fontSize: 18
    },
    correctOption: {
        borderColor: '#4CAF50',
        backgroundColor: '#D4EDDA',
        borderWidth: 2
    },
    incorrectOption: {
        borderColor: '#F44336',
        backgroundColor: '#F8D7DA',
        borderWidth: 2
    },
    nextButton: {
        backgroundColor: '#007BFF',
        padding: 15,
        borderRadius: 12,
        marginTop: 20,
        alignItems: 'center'
    },
    nextButtonText: {
        color: '#ffffff',
        fontSize: 18,
        fontWeight: 'bold'
    },
    timeoutMessage: {
        backgroundColor: '#d35151ff',
        padding: 10,
        borderRadius: 8,
        marginTop: 100,
        alignItems: 'center',
    },
    timeoutText: {
        color: '#ffff',
        fontWeight: 'bold',
        fontSize: 18,
    },

});