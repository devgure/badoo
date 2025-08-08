// mobile-app/components/ChatScreen.tsx
import React, { useState, useEffect } from 'react';
import { View, TextInput, Button, FlatList, Text } from 'react-native';
import { firebase } from '../firebase/config';

export default function ChatScreen({ route }) {
  const { chatId, userId } = route.params;
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');

  useEffect(() => {
    const unsubscribe = firebase
      .firestore()
      .collection('chats')
      .doc(chatId)
      .collection('messages')
      .orderBy('timestamp', 'desc')
      .onSnapshot(snapshot => {
        const msgs = snapshot.docs.map(doc => doc.data());
        setMessages(msgs);
      });

    return () => unsubscribe();
  }, [chatId]);

  const sendMessage = () => {
    if (input.trim()) {
      firebase.firestore().collection('chats').doc(chatId).collection('messages').add({
        senderId: userId,
        content: input,
        timestamp: firebase.firestore.FieldValue.serverTimestamp(),
      });
      setInput('');
    }
  };

  return (
    <View style={{ flex: 1, padding: 10 }}>
      <FlatList
        data={messages}
        inverted
        renderItem={({ item }) => (
          <View style={{ padding: 10, backgroundColor: item.senderId === userId ? '#DCF8C6' : '#fff', alignSelf: item.senderId === userId ? 'flex-end' : 'flex-start', margin: 5, borderRadius: 10 }}>
            <Text>{item.content}</Text>
          </View>
        )}
      />
      <View style={{ flexDirection: 'row', padding: 10 }}>
        <TextInput value={input} onChangeText={setInput} style={{ flex: 1, borderWidth: 1, padding: 10 }} />
        <Button title="Send" onPress={sendMessage} />
      </View>
    </View>
  );
}