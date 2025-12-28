import { useEffect, useRef, useState } from "react"
import {
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  TouchableWithoutFeedback,
} from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { apiFetch } from "@/lib/api"

type Message = {
  id: string
  role: "user" | "assistant"
  text: string
}

export default function AIChatScreen() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      text: "Привет! Я AI-ассистент университета. Чем могу помочь?",
    },
  ])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)

  const listRef = useRef<FlatList>(null)

  // автоскролл при новых сообщениях
  useEffect(() => {
    listRef.current?.scrollToEnd({ animated: true })
  }, [messages])

  const sendMessage = async () => {
    if (!input.trim() || loading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      text: input.trim(),
    }

    setMessages(prev => [...prev, userMessage])
    setInput("")
    setLoading(true)

    try {
      const res = await apiFetch("/ai/chat", {
        method: "POST",
        body: JSON.stringify({ message: userMessage.text }),
      })

      const aiMessage: Message = {
        id: Date.now().toString() + "_ai",
        role: "assistant",
        text: res.answer,
      }

      setMessages(prev => [...prev, aiMessage])
    } catch {
      setMessages(prev => [
        ...prev,
        {
          id: Date.now().toString() + "_error",
          role: "assistant",
          text: "Произошла ошибка. Попробуй позже.",
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 10 : 0}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={{ flex: 1 }}>

          
            <FlatList
              ref={listRef}
              data={messages}
              keyExtractor={item => item.id}
              contentContainerStyle={styles.list}
              keyboardShouldPersistTaps="handled"
              keyboardDismissMode="on-drag"
              renderItem={({ item }) => (
                <View
                  style={[
                    styles.message,
                    item.role === "user"
                      ? styles.user
                      : styles.assistant,
                  ]}
                >
                  <Text style={styles.text}>{item.text}</Text>
                </View>
              )}
            />

            {/* индикатор "AI печатает" */}
            {loading && (
              <View style={styles.typing}>
                <ActivityIndicator size="small" color="#aaa" />
                <Text style={styles.typingText}>AI печатает…</Text>
              </View>
            )}

            <View style={styles.inputRow}>
              <TextInput
                value={input}
                onChangeText={setInput}
                placeholder="Спроси ассистента…"
                placeholderTextColor="#777"
                style={styles.input}
                multiline
              />

              <Pressable
                onPress={sendMessage}
                style={[
                  styles.send,
                  loading || !input.trim() ? styles.sendDisabled : null,
                ]}
                disabled={loading || !input.trim()}
              >
                <Text style={styles.sendText}>➤</Text>
              </Pressable>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#0B0B0F",
  },
  list: {
    padding: 16,
    gap: 12,
  },
  message: {
    maxWidth: "85%",
    padding: 12,
    borderRadius: 12,
  },
  user: {
    alignSelf: "flex-end",
    backgroundColor: "#2563eb",
  },
  assistant: {
    alignSelf: "flex-start",
    backgroundColor: "#1f2937",
  },
  text: {
    color: "#fff",
    fontSize: 15,
    lineHeight: 20,
  },
  typing: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 16,
    paddingBottom: 6,
  },
  typingText: {
    color: "#aaa",
    fontSize: 13,
  },
  inputRow: {
    flexDirection: "row",
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.1)",
  },
  input: {
    flex: 1,
    color: "#fff",
    fontSize: 15,
    padding: 10,
    backgroundColor: "#111827",
    borderRadius: 10,
    marginRight: 8,
    maxHeight: 120,
  },
  send: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#2563eb",
    justifyContent: "center",
    alignItems: "center",
  },
  sendDisabled: {
    backgroundColor: "#374151",
  },
  sendText: {
    color: "#fff",
    fontSize: 18,
  },
})
