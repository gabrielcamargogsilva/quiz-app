import React, { useRef, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Animated, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient'; // Importe o componente de gradiente

// Definimos as props que este componente vai receber.
type HomeScreenProps = {
  onStartQuiz: () => void;
};

export default function HomeScreen({ onStartQuiz }: HomeScreenProps) {
  // Refs para as animações
  const titleOpacity = useRef(new Animated.Value(0)).current;
  const buttonScale = useRef(new Animated.Value(0.9)).current;

  // Efeito para animar a entrada dos elementos
  useEffect(() => {
    Animated.timing(titleOpacity, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();

    Animated.timing(buttonScale, {
      toValue: 1,
      duration: 1200,
      useNativeDriver: true,
    }).start();
  }, [titleOpacity, buttonScale]); // Dependências para garantir que a animação rode apenas uma vez

  // Handler para o efeito de pressão no botão
  const handlePressIn = () => {
    Animated.spring(buttonScale, {
      toValue: 0.95, // Pequena redução na escala ao pressionar
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(buttonScale, {
      toValue: 1, // Retorna à escala normal após soltar
      useNativeDriver: true,
    }).start(() => onStartQuiz()); // Chama onStartQuiz quando a animação de retorno terminar
  };

  return (
    <LinearGradient
      colors={['#ADD8E6', '#87CEEB']} // Gradiente de azul claro para um azul mais suave (LightBlue to SkyBlue)
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      {/* Logo ou Ícone do Quiz */}
      {/* <Image
        source={require('@/assets/images/quiz-icon.png')} // Substitua pelo caminho do seu ícone
        style={styles.logo}
        resizeMode="contain" // Garante que o ícone se ajuste sem distorção
      /> */}

      <Animated.View style={{ opacity: titleOpacity }}>
        <Text style={styles.title}>Quiz de Saúde Mental</Text>
      </Animated.View>

      <Text style={styles.description}>
        Teste seus conhecimentos e aprenda mais sobre saúde mental.
      </Text>

      {/* Botão de Iniciar Quiz com animação */}
      <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
        <TouchableOpacity
          style={styles.startButton}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          activeOpacity={1} // Para que a animação de escala seja mais visível
        >
          <Text style={styles.startButtonText}>Iniciar Quiz</Text>
        </TouchableOpacity>
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  logo: {
    width: 150, // Tamanho do logo
    height: 150, // Tamanho do logo
    marginBottom: 30, // Espaço abaixo do logo
  },
  title: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#0D47A1', // Um azul mais escuro, mas ainda vibrante (DarkBlue)
    marginBottom: 20,
    textAlign: 'center',
  },
  description: {
    fontSize: 18,
    color: '#4682B4', // Um tom de azul aço (SteelBlue)
    textAlign: 'center',
    marginBottom: 40,
    paddingHorizontal: 20,
    lineHeight: 24, // Melhora a legibilidade
  },
  startButton: {
    backgroundColor: '#4682B4', // Azul Aço para o botão, combinando com a descrição
    paddingVertical: 18,
    paddingHorizontal: 55,
    borderRadius: 35, // Bordas ainda mais arredondadas
    elevation: 8, // Sombra mais acentuada
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5.84,
  },
  startButtonText: {
    color: '#FFFFFF',
    fontSize: 24, // Tamanho de fonte maior para o botão
    fontWeight: 'bold',
  },
});