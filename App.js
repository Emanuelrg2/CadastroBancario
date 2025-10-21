import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  Switch,
  Button,
  Alert,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import Slider from '@react-native-community/slider';
import { Picker } from '@react-native-picker/picker';

const MAX_WIDTH = Dimensions.get('window').width > 400 ? 400 : '100%';

export default function App() {
  const [nome, setNome] = useState('');
  const [idade, setIdade] = useState('');
  const [sexo, setSexo] = useState('Masculino');
  const [limite, setLimite] = useState(500);
  const [estudante, setEstudante] = useState(false);
  const [dadosExibidos, setDadosExibidos] = useState(null);
  function handleCadastro() {
    if (nome.trim() === '' || idade.trim() === '') {
      Alert.alert('Erro', 'Preencha Nome e Idade.');
      return;
    }
    
    const idadeNum = parseInt(idade, 10);
    if (isNaN(idadeNum) || idadeNum <= 0) {
        Alert.alert('Erro', 'Idade inválida.');
        return;
    }

    const dados = {
      Nome: nome,
      Idade: idadeNum,
      Sexo: sexo,
      Limite: `R$ ${limite.toFixed(2)}`,
      Estudante: estudante ? 'Sim' : 'Não',
    };

    const dadosFormatados = Object.keys(dados)
      .map(key => `${key}: ${dados[key]}`)
      .join('\n');

    Alert.alert('Cadastrado com Sucesso', dadosFormatados);
    setDadosExibidos(dados);
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.formWrapper}>
        
        <Text style={styles.titulo}>Cadastro de Cliente</Text>

        <Text style={styles.label}>Nome:</Text>
        <TextInput style={styles.input} placeholder="Seu nome" value={nome} onChangeText={setNome} />

        <Text style={styles.label}>Idade:</Text>
        <TextInput style={styles.input} placeholder="Sua idade" keyboardType="numeric" value={idade} onChangeText={setIdade} />

        <Text style={styles.label}>Sexo:</Text>
        <View style={styles.pickerContainer}>
          <Picker selectedValue={sexo} onValueChange={setSexo} style={styles.picker}>
            <Picker.Item label="Masculino" value="Masculino" />
            <Picker.Item label="Feminino" value="Feminino" />
            <Picker.Item label="Outro" value="Outro" />
          </Picker>
        </View>

        <Text style={styles.label}>
          Limite Inicial: R$ {limite.toFixed(2)}
        </Text>
        <Slider
          style={styles.slider}
          minimumValue={100}
          maximumValue={5000}
          step={100}
          value={limite}
          onValueChange={setLimite}
          minimumTrackTintColor="#007bff"
        />

        <View style={styles.switchContainer}>
          <Text style={styles.label}>Estudante?</Text>
          <Switch onValueChange={setEstudante} value={estudante} />
        </View>

        <View style={{ marginTop: 20 }}>
          <Button title="CADASTRAR" onPress={handleCadastro} />
        </View>

        {dadosExibidos && (
          <View style={styles.resultContainer}>
            <Text style={styles.resultTitle}>Dados:</Text>
            {Object.keys(dadosExibidos).map(key => (
              <Text key={key} style={styles.resultText}>
                <Text style={{ fontWeight: 'bold' }}>{key}:</Text> {dadosExibidos[key]}
              </Text>
            ))}
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F4EC',
    paddingTop: 40,
    alignItems: 'center', 
  },
  formWrapper: {
    width: MAX_WIDTH,
    paddingHorizontal: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 15,
    marginBottom: 5,
    color: '#555',
  },
  input: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
  pickerContainer: {
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    overflow: 'hidden',
  },
  picker: {
    height: 40,
    width: '100%',
  },
  slider: {
    width: '100%',
    height: 40,
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 15,
  },
  resultContainer: {
    marginTop: 30,
    padding: 15,
    backgroundColor: '#f1f1f1',
    borderRadius: 8,
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  resultText: {
    fontSize: 15,
  },
});