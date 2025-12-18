import React, { useState, useRef } from 'react';
import { 
  StyleSheet, Text, View, TextInput, TouchableOpacity, 
  FlatList, KeyboardAvoidingView, Platform, Image 
} from 'react-native';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
}

const BOT_AVATAR = "https://cdn-icons-png.flaticon.com/512/4712/4712035.png";
const USER_AVATAR = "https://www.bing.com/th/id/OIP.AY0mnvMrBMvP6EbtpBBXiwHaLG?w=154&h=211&c=8&rs=1&qlt=90&o=6&pid=3.1&rm=2";

export default function ChatScreen() {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', text: 'Bonjour ! Je suis ton assistant. Comment puis-je t\'aider ?', sender: 'bot' }
  ]);
  const [inputText, setInputText] = useState('');
  const flatListRef = useRef<FlatList>(null);

  const handleSend = () => {
    if (inputText.trim() === '') return;

    const userMessage: Message = { id: Date.now().toString(), text: inputText, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);
    const currentInput = inputText.toLowerCase();
    setInputText('');

    setTimeout(() => {
      let botReply = "Désolé, je n'ai pas compris. Peux-tu reformuler ?";
      
      // Logique de réponses enrichie
      if (currentInput.includes('bonjour') || currentInput.includes('salut')) {
        botReply = "Salut ! Ravi de te voir. Que puis-je faire pour toi ?";
      } else if (currentInput.includes('ca va')) {
        botReply = "Je fonctionne à merveille ! Et toi, comment se passe ta journée ?";
      } else if (currentInput.includes('ton nom') || currentInput.includes('qui es-tu')) {
        botReply = "Je suis ton premier bot React Native !";
      } else if (currentInput.includes('heure')) {
        botReply = `Il est actuellement ${new Date().toLocaleTimeString()}.`;
      } else if (currentInput.includes('météo')) {
        botReply = "Il fait toujours beau dans le cloud ! ☀️";
      }

      const botMessage: Message = { id: (Date.now() + 1).toString(), text: botReply, sender: 'bot' };
      setMessages(prev => [...prev, botMessage]);
    }, 1000);
  };

  const renderItem = ({ item }: { item: Message }) => (
    <View style={[
      styles.messageRow, 
      item.sender === 'user' ? styles.userRow : styles.botRow
    ]}>
      {/* Avatar du Bot (à gauche) */}
      {item.sender === 'bot' && <Image source={{ uri: BOT_AVATAR }} style={styles.avatar} />}
      
      <View style={[
        styles.messageBubble, 
        item.sender === 'user' ? styles.userBubble : styles.botBubble
      ]}>
        <Text style={item.sender === 'user' ? styles.userText : styles.botText}>
          {item.text}
        </Text>
      </View>

      {/* Avatar de l'Utilisateur (à droite) */}
      {item.sender === 'user' && <Image source={{ uri: USER_AVATAR }} style={styles.avatar} />}
    </View>
  );

  return (
    <View style={styles.container}>
      {/* HEADER DE PROFIL */}
      <View style={styles.header}>
        <Image source={{ uri: USER_AVATAR }} style={styles.headerAvatar} />
        <View>
          <Text style={styles.headerName}>Mon Profil</Text>
          <Text style={styles.headerStatus}>En ligne</Text>
        </View>
      </View>

      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd()}
      />

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} keyboardVerticalOffset={100}>
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            value={inputText}
            onChangeText={setInputText}
            placeholder="Écrivez un message..."
          />
          <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
            <Text style={styles.sendButtonText}>Envoyer</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FB' },
  // Styles du Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 50,
    paddingBottom: 15,
    paddingHorizontal: 20,
    backgroundColor: '#FFF',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
  },
  headerAvatar: { width: 45, height: 45, borderRadius: 22.5, marginRight: 15 },
  headerName: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  headerStatus: { fontSize: 13, color: '#4CAF50' },

  listContent: { paddingHorizontal: 10, paddingBottom: 20, paddingTop: 10 },
  
  // Alignement des messages avec avatars
  messageRow: { flexDirection: 'row', alignItems: 'flex-end', marginVertical: 5 },
  userRow: { alignSelf: 'flex-end' },
  botRow: { alignSelf: 'flex-start' },
  
  avatar: { width: 30, height: 30, borderRadius: 15, marginHorizontal: 8 },
  
  messageBubble: { padding: 12, borderRadius: 18, maxWidth: '75%' },
  userBubble: { backgroundColor: '#007AFF', borderBottomRightRadius: 2 },
  botBubble: { backgroundColor: '#E9E9EB', borderBottomLeftRadius: 2 },
  
  userText: { color: '#fff', fontSize: 15 },
  botText: { color: '#333', fontSize: 15 },

  inputContainer: {
    flexDirection: 'row',
    padding: 15,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#EEE',
    alignItems: 'center'
  },
  input: {
    flex: 1,
    height: 40,
    backgroundColor: '#F0F2F5',
    borderRadius: 20,
    paddingHorizontal: 15,
    marginRight: 10
  },
  sendButton: { backgroundColor: '#007AFF', paddingVertical: 8, paddingHorizontal: 15, borderRadius: 20 },
  sendButtonText: { color: '#fff', fontWeight: 'bold' }
});