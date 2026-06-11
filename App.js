import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert, ScrollView } from 'react-native';

export default function App() {
  const [telaAtual, setTelaAtual] = useState('boas-vindas');

  const [nome, setNome] = useState('');
  const [dataNasc, setDataNasc] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');

  const handleCadastro = () => {
    if (!nome || !dataNasc || !email || !telefone) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos.');
      return;
    }
    Alert.alert('Sucesso', `Cadastro realizado para: ${nome}`);

  };

  if (telaAtual === 'boas-vindas') {
    return (
      <View style={styles.containerBoasVindas}>
        <Text style={styles.titulo}>Cadastro do Denis 3000.</Text>
        
        <TouchableOpacity 
          style={styles.botao} 
          onPress={() => setTelaAtual('cadastro')}
        >
          <Text style={styles.textoBotao}>Ir para o Cadastro</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.containerCadastro}>
      <TouchableOpacity 
        style={styles.botaoVoltar} 
        onPress={() => setTelaAtual('boas-vindas')}
      >
        <Text style={styles.textoBotaoVoltar}>← Voltar</Text>
      </TouchableOpacity>

      <Text style={styles.titulo}>Crie sua conta</Text>
      <Text style={styles.subtitulo}>Preencha os campos abaixo para se registrar.</Text>

      <View style={styles.form}>
        <Text style={styles.label}>Nome Completo</Text>
        <TextInput 
          style={styles.input} 
          placeholder="Ex: Bananilson da Silva Feijoada" 
          value={nome}
          onChangeText={setNome}
        />

        <Text style={styles.label}>Data de Nascimento</Text>
        <TextInput 
          style={styles.input} 
          placeholder="DD/MM/AAAA" 
          keyboardType="numeric"
          value={dataNasc}
          onChangeText={setDataNasc}
        />

        <Text style={styles.label}>E-mail</Text>
        <TextInput 
          style={styles.input} 
          placeholder="seuemail@provedor.com" 
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />

        <Text style={styles.label}>Telefone</Text>
        <TextInput 
          style={styles.input} 
          placeholder="(00) 99999-9999" 
          keyboardType="phone-pad"
          value={telefone}
          onChangeText={setTelefone}
        />

        <TouchableOpacity style={styles.botaoSubmit} onPress={handleCadastro}>
          <Text style={styles.textoBotaoSubmit}>Cadastrar</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  // cadastro show de bola
  containerBoasVindas: {
    flex: 1,
    backgroundColor: '#0A0A10',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#D3D3E4',
    marginBottom: 10,
    textAlign: 'center',
    marginTop: 20,
  },
  subtitulo: {
    fontSize: 15,
    color: '#62629D',
    marginBottom: 40,
    textAlign: 'center',
  },
  botao: {
    backgroundColor: '#515181',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 8,
  },
  textoBotao: {
    color: '#EFEFF5',
    fontSize: 18,
    fontWeight: 'bold',
  },
  
  containerCadastro: {
    flexGrow: 1,
    backgroundColor: '#0A0A10',
    padding: 24,
    paddingTop: 50,
  },
  botaoVoltar: {
    marginBottom: 20,
  },
  textoBotaoVoltar: {
    color: '#D3D3E4',
    fontSize: 16,
    fontWeight: 'bold',
  },
  form: {
    width: '100%',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#62629D',
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#f9f9f9',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 16,
    color: '#333',
  },
  botaoSubmit: {
    backgroundColor: '#3F3F64',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  textoBotaoSubmit: {
    color: '#D3D3E4',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
