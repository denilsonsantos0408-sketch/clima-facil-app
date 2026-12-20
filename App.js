
import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  ScrollView, StyleSheet, SafeAreaView
} from 'react-native';

export default function App() {
  const [tela, setTela] = useState('inicio');
  const [nome, setNome] = useState('');
  const [cpf, setCpf] = useState('');
  const [celular, setCelular] = useState('');
  const [senha, setSenha] = useState('');

  const azul = '#0756A5';

  const botao = (texto, acao) => (
    <TouchableOpacity style={s.botao} onPress={acao}>
      <Text style={s.botaoTexto}>{texto}</Text>
    </TouchableOpacity>
  );

  const campo = (texto, valor, alterar, tipo = 'default') => (
    <TextInput
      style={s.input}
      placeholder={texto}
      value={valor}
      onChangeText={alterar}
      keyboardType={tipo}
      placeholderTextColor="#8996A5"
      secureTextEntry={texto === 'Senha'}
    />
  );

  const aparelho = (modelo) => (
    <View style={s.card}>
      <Text style={s.ar}>❄️</Text>
      <Text style={s.modelo}>Ar-condicionado {modelo}</Text>
      <Text style={s.preco}>R$ 270,00 / mês</Text>
      <Text style={s.detalhe}>Aluguel mensal</Text>
      {botao('Solicitar aluguel', () => setTela('cadastro'))}
    </View>
  );

  return (
    <SafeAreaView style={s.container}>
      <ScrollView contentContainerStyle={s.conteudo}>
        <View style={s.topo}>
          <Text style={s.logo}>❄️ CLIMA FÁCIL</Text>
          <Text style={s.subLogo}>LOCAÇÕES</Text>
        </View>

        {tela === 'inicio' && <>
          <Text style={s.titulo}>Conforto para sua casa!</Text>
          <Text style={s.texto}>
            Alugue seu ar-condicionado com praticidade e segurança.
          </Text>
          {botao('Entrar na minha conta', () => setTela('login'))}
          {botao('Criar minha conta', () => setTela('cadastro'))}
          <Text style={s.secao}>Nossos aparelhos</Text>
          {aparelho('9.000 BTUs')}
          {aparelho('12.000 BTUs')}
        </>}

        {tela === 'login' && <>
          <Text style={s.titulo}>Bem-vindo de volta!</Text>
          {campo('Celular', celular, setCelular, 'phone-pad')}
          {campo('Senha', senha, setSenha)}
          {botao('Entrar', () => setTela('cliente'))}
          {botao('Criar cadastro', () => setTela('cadastro'))}
        </>}

        {tela === 'cadastro' && <>
          <Text style={s.titulo}>Criar minha conta</Text>
          {campo('Nome completo', nome, setNome)}
          {campo('CPF', cpf, setCpf, 'numeric')}
          {campo('Celular / WhatsApp', celular, setCelular, 'phone-pad')}
          {campo('Senha', senha, setSenha)}
          {botao('Cadastrar', () => setTela('cliente'))}
        </>}

        {tela === 'cliente' && <>
          <Text style={s.titulo}>Área do cliente</Text>
          <Text style={s.texto}>Olá, {nome || 'cliente'}!</Text>
          {botao('Ver aparelhos disponíveis', () => setTela('catalogo'))}
          {botao('Solicitar instalação', () => setTela('instalacao'))}
          {botao('Solicitar manutenção', () => setTela('manutencao'))}
          {botao('Voltar ao início', () => setTela('inicio'))}
        </>}

        {tela === 'catalogo' && <>
          <Text style={s.titulo}>Nossos aparelhos</Text>
          {aparelho('9.000 BTUs')}
          {aparelho('12.000 BTUs')}
        </>}

        {tela === 'instalacao' && <>
          <Text style={s.titulo}>Solicitar instalação</Text>
          {campo('Nome completo', nome, setNome)}
          {campo('Cidade', '', () => {})}
          {campo('Bairro', '', () => {})}
          {campo('Rua', '', () => {})}
          {campo('Número da casa', '', () => {}, 'numeric')}
          {botao('Enviar solicitação', () => setTela('cliente'))}
        </>}

        {tela === 'manutencao' && <>
          <Text style={s.titulo}>Solicitar manutenção</Text>
          {campo('Nome completo', nome, setNome)}
          {campo('Celular', celular, setCelular, 'phone-pad')}
          {campo('Descreva o problema', '', () => {})}
          {botao('Enviar solicitação', () => setTela('cliente'))}
        </>}

        <View style={s.rodape}>
          <Text style={s.rodapeTexto}>CLIMA FÁCIL LOCAÇÕES</Text>
          <Text style={s.detalhe}>Conforto e qualidade para você.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F2F7FC' },
  conteudo: { padding: 20 },
  topo: {
    backgroundColor: '#0756A5',
    padding: 24,
    borderRadius: 18,
    alignItems: 'center',
    marginBottom: 25
  },
  logo: { color: '#FFFFFF', fontSize: 25, fontWeight: 'bold' },
  subLogo: { color: '#D9EEFF', fontSize: 13, letterSpacing: 4 },
  titulo: { fontSize: 25, fontWeight: 'bold', color: '#12395F', marginBottom: 15 },
  texto: { fontSize: 16, color: '#53677C', marginBottom: 18 },
  secao: { fontSize: 21, fontWeight: 'bold', color: '#12395F', marginTop: 28, marginBottom: 12 },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    elevation: 3
  },
  ar: { fontSize: 48, textAlign: 'center' },
  modelo: { fontSize: 19, fontWeight: 'bold', color: '#12395F', textAlign: 'center' },
  preco: { fontSize: 22, color: '#087BCE', fontWeight: 'bold', textAlign: 'center', marginTop: 10 },
  detalhe: { color: '#718096', textAlign: 'center', margin: 8 },
  botao: {
    backgroundColor: '#0874C9',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 12
  },
  botaoTexto: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D7E2ED',
    padding: 15,
    borderRadius: 11,
    marginBottom: 12,
    fontSize: 16
  },
  rodape: { marginTop: 35, padding: 20, alignItems: 'center' },
  rodapeTexto: { color: '#0756A5', fontWeight: 'bold', letterSpacing: 1 }
});
