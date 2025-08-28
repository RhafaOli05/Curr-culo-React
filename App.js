import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, ImageBackground, ScrollView } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Currículooo Lindo e Belo</Text>
      <View style={styles.tarefas}>
        <Text style={styles.text}>
          RHAFAELLA OLIVEIRA CONCEIÇÃO{"\n"}
          Programadora pelo CHAT GPT;{"\n"}
          Estado civil: Casada;{"\n"}
          Idade: 27 anos{"\n"}
          E-mail: Rhafa@gmail.com;{"\n"}
          Contato: 12-33567894512;{"\n"}
          Endereço: Conhecido como beco.
        </Text>
      </View>

      <View style={styles.tarefas}>
        <Text style={styles.text}>
          OBJETIVO:{"\n"}
          Concluir o curso de Desenvolvimento de Sistemas na ETEC Cidade Tiradentes.{"\n"}
          Spoiler: Tá difícil.
        </Text>
      </View>

      <View style={styles.tarefas}>
        <Text style={styles.text}>
          FORMAÇÃO:{"\n"}
          2014-2023 Ensino Fundamental na instituição Oswaldo Aranha;{"\n"}
          2024-2026 Ensino Médio integrado com o curso técnico em DS.{"\n\n"}
          CURSOS COMPLEMENTARES:{"\n"}
          Duolingo;{"\n"}
          Violão.
        </Text>
      </View>

      <View style={styles.tarefas}>
        <Text style={styles.text}>
          EXPERIÊNCIA:{"\n"}
          Ser uma ótima amiga 2024 - infinitamente;{"\n"}
          Sempre apoiar em tudo 2024 - infinitamente;{"\n"}
          Alimentar paranóias 2024 - até alguém quebrar a cara.
        </Text>
        <StatusBar style="auto" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#d9cfff',
    padding: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  tarefas: {
    backgroundColor: '#ede8ffff',
    borderWidth: 1,
    borderColor: 'black',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
  },
  text: {
    fontSize: 18,
    textAlign: 'center',
  },
});
