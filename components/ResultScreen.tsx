import { StyleSheet, Text, View, TouchableOpacity, Animated } from "react-native";
import { useEffect, useRef } from "react";

type ResultScreenProps = {
    score: number;
    totalQuestions: number;
    highScore: number;
    onPlayAgain: () => void;
    onGoHome: () => void;
};

export default function ResultScreen({ score, totalQuestions, onPlayAgain, onGoHome, highScore }: ResultScreenProps) {
    const isNewHighScore = score > highScore;
    const playAgainScale = useRef(new Animated.Value(1)).current;
    const goHomeScale = useRef(new Animated.Value(1)).current;

    // Função para animar os botões
    const handlePressIn = (scaleRef: Animated.Value) => {
        Animated.timing(scaleRef, {
            toValue: 0.95,
            duration: 150,
            useNativeDriver: true,
        }).start();
    };

    const handlePressOut = (scaleRef: Animated.Value, callback: () => void) => {
        Animated.timing(scaleRef, {
            toValue: 1,
            duration: 150,
            useNativeDriver: true,
        }).start(callback);
    };

    return (
        
        <View style={styles.container}>
            <Text style={styles.title}>Fim de Jogo!</Text>

            <Text style={[styles.scoreText, isNewHighScore && styles.newHighScoreText]}>
                Você acertou {score} de {totalQuestions} perguntas!
            </Text>

            <Text style={[styles.highScoreText, isNewHighScore && styles.newHighScoreLabelText]}>
                {isNewHighScore ? "Novo Recorde!" : "Seu Recorde:"} {highScore}
            </Text>

            <Animated.View style={{ transform: [{ scale: playAgainScale }] }}>
                <TouchableOpacity
                    style={styles.button}
                    onPressIn={() => handlePressIn(playAgainScale)}
                    onPressOut={() => handlePressOut(playAgainScale, onPlayAgain)}
                    activeOpacity={1}
                >
                    <Text style={styles.buttonText}>Jogar Novamente</Text>
                </TouchableOpacity>
            </Animated.View>

            <Animated.View style={{ transform: [{ scale: goHomeScale }] }}>
                <TouchableOpacity
                    style={[styles.button, styles.homeButton]}
                    onPressIn={() => handlePressIn(goHomeScale)}
                    onPressOut={() => handlePressOut(goHomeScale, onGoHome)}
                    activeOpacity={1}
                >
                    <Text style={styles.buttonText}>Página Inicial</Text>
                </TouchableOpacity>
            </Animated.View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#ADD8E6', // Fundo azul claro da Home
        padding: 20,
    },
    title: {
        fontSize: 40,
        fontWeight: 'bold',
        marginBottom: 20,
        color: '#1565C0', // Azul escuro do título da Home
    },
    scoreText: {
        fontSize: 28,
        marginBottom: 10,
        color: '#1565C0',
        textAlign: 'center',
        fontWeight: 'bold',
    },
    highScoreText: {
        fontSize: 22,
        marginBottom: 40,
        color: '#000000ff', // Azul médio para o recorde padrão
    },
    newHighScoreText: {
        color: '#4CAF50', // Verde para o novo recorde
        fontSize: 32,
    },
    newHighScoreLabelText: {
        color: '#1E88E5', // Azul escuro para a label
        fontWeight: 'bold',
        fontSize: 26,
    },
    button: {
        backgroundColor: '#2196F3', // Azul vibrante do botão da Home
        paddingVertical: 15,
        paddingHorizontal: 50, // Tamanho igual ao da Home
        borderRadius: 30, // Bordas arredondadas da Home
        marginTop: 15,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 22,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    homeButton: {
        backgroundColor: '#04a63aff', // Um tom de azul diferente, mas que combina
    },
});