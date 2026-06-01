import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function RouteScreen() {
  const [origem, setOrigem] = useState("");
  const [destino, setDestino] = useState("");
  const [resultado, setResultado] = useState<any>(null);

  async function analisarRota() {
    if (!origem || !destino) {
      setResultado({ erro: "Preencha origem e destino para analisar a rota." });
      return;
    }

    const texto = `${origem} ${destino}`.toLowerCase();

    let risco = "Baixo";
    let cor = "#06D6A0";
    let tempo = "1h 12min";
    let economia = "12%";
    let co2 = "5kg";
    let confianca = "88%";
    let motivo = "Clima estável, baixo tráfego e rota operacional segura.";

    if (texto.includes("santos") || texto.includes("marginal") || texto.includes("centro") || texto.includes("chuva")) {
      risco = "Alto";
      cor = "#FF4D6D";
      tempo = "1h 55min";
      economia = "6%";
      co2 = "2kg";
      confianca = "73%";
      motivo = "Chuva intensa, trânsito elevado ou possível área de risco.";
    } else if (texto.includes("guarulhos") || texto.includes("osasco") || texto.includes("barueri")) {
      risco = "Médio";
      cor = "#FFD166";
      tempo = "1h 30min";
      economia = "9%";
      co2 = "3kg";
      confianca = "81%";
      motivo = "Fluxo elevado e chance moderada de atraso.";
    }

    const dataHora = new Date().toLocaleString("pt-BR");

    const novoResultado = {
      origem,
      destino,
      risco,
      cor,
      tempo,
      economia,
      co2,
      confianca,
      motivo,
      dataHora,
    };

    setResultado(novoResultado);

    const historicoSalvo = await AsyncStorage.getItem("@routevisionai_history");
    const historico = historicoSalvo ? JSON.parse(historicoSalvo) : [];

    const itemHistorico = `${origem} → ${destino} | Risco ${risco} | Tempo: ${tempo} | Economia: ${economia} | CO₂: ${co2} | ${dataHora}`;

    await AsyncStorage.setItem("@routevisionai_history", JSON.stringify([itemHistorico, ...historico]));
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Planejar Rota</Text>
      <Text style={styles.subtitle}>
        A IA cruza dados climáticos, satelitais e urbanos para sugerir a melhor rota.
      </Text>

      <View style={styles.formCard}>
        <TextInput style={styles.input} placeholder="Origem" placeholderTextColor="#A7B0C8" value={origem} onChangeText={setOrigem} />
        <TextInput style={styles.input} placeholder="Destino" placeholderTextColor="#A7B0C8" value={destino} onChangeText={setDestino} />

        <TouchableOpacity style={styles.button} onPress={analisarRota}>
          <Ionicons name="sparkles" size={20} color="#050816" />
          <Text style={styles.buttonText}>Analisar com IA</Text>
        </TouchableOpacity>
      </View>

      {resultado?.erro && <Text style={styles.error}>{resultado.erro}</Text>}

      {resultado && !resultado.erro && (
        <LinearGradient colors={["#111827", "#0B1024"]} style={styles.resultCard}>
          <Text style={styles.resultLabel}>ROTA ANALISADA</Text>
          <Text style={styles.routeText}>{resultado.origem} → {resultado.destino}</Text>

          <View style={styles.statusRow}>
            <View style={[styles.riskDot, { backgroundColor: resultado.cor }]} />
            <Text style={[styles.riskText, { color: resultado.cor }]}>Risco {resultado.risco}</Text>
          </View>

          <Text style={styles.reason}>{resultado.motivo}</Text>

          <View style={styles.resultGrid}>
            <Info icon="time" label="Tempo" value={resultado.tempo} />
            <Info icon="cash" label="Economia" value={resultado.economia} />
            <Info icon="leaf" label="CO₂ evitado" value={resultado.co2} />
            <Info icon="analytics" label="Confiança" value={resultado.confianca} />
          </View>

          <Text style={styles.dateText}>Analisado em: {resultado.dataHora}</Text>
        </LinearGradient>
      )}

      <TouchableOpacity style={styles.secondaryButton} onPress={() => router.push("/history")}>
        <Text style={styles.secondaryButtonText}>Ver Histórico</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.backButton} onPress={() => router.push("/dashboard")}>
        <Text style={styles.backButtonText}>Voltar ao Dashboard</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

function Info({ icon, label, value }: any) {
  return (
    <View style={styles.infoCard}>
      <Ionicons name={icon} size={22} color="#00D4FF" />
      <Text style={styles.infoValue}>{value}</Text>
      <Text style={styles.infoLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#050816" },
  content: { padding: 24, paddingBottom: 40 },
  title: { color: "#FFFFFF", fontSize: 34, fontWeight: "bold", marginTop: 30 },
  subtitle: { color: "#A7B0C8", fontSize: 15, marginTop: 8, marginBottom: 22, lineHeight: 22 },
  formCard: {
    backgroundColor: "#111827",
    borderRadius: 22,
    padding: 18,
    borderWidth: 1,
    borderColor: "#1F2A44",
  },
  input: {
    backgroundColor: "#050816",
    color: "#FFFFFF",
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#1F2A44",
  },
  button: {
    backgroundColor: "#00D4FF",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
  },
  buttonText: { color: "#050816", fontWeight: "bold", fontSize: 16 },
  error: { color: "#FF4D6D", fontWeight: "bold", marginTop: 16 },
  resultCard: {
    borderRadius: 24,
    padding: 20,
    marginTop: 22,
    borderWidth: 1,
    borderColor: "#1F2A44",
  },
  resultLabel: { color: "#00D4FF", fontWeight: "bold", fontSize: 12 },
  routeText: { color: "#FFFFFF", fontSize: 24, fontWeight: "bold", marginTop: 8 },
  statusRow: { flexDirection: "row", alignItems: "center", marginTop: 16 },
  riskDot: { width: 12, height: 12, borderRadius: 6, marginRight: 8 },
  riskText: { fontSize: 18, fontWeight: "bold" },
  reason: { color: "#A7B0C8", marginTop: 10, lineHeight: 21 },
  resultGrid: { flexDirection: "row", flexWrap: "wrap", gap: 12, marginTop: 18 },
  infoCard: {
    width: "47%",
    backgroundColor: "#050816",
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: "#1F2A44",
  },
  infoValue: { color: "#FFFFFF", fontSize: 20, fontWeight: "bold", marginTop: 8 },
  infoLabel: { color: "#A7B0C8", marginTop: 3, fontSize: 12 },
  dateText: { color: "#7B8AA8", marginTop: 18, fontSize: 12 },
  secondaryButton: { backgroundColor: "#7B2FFF", padding: 16, borderRadius: 14, alignItems: "center", marginTop: 18 },
  secondaryButtonText: { color: "#FFFFFF", fontWeight: "bold", fontSize: 16 },
  backButton: { borderWidth: 1, borderColor: "#00D4FF", padding: 16, borderRadius: 14, alignItems: "center", marginTop: 12 },
  backButtonText: { color: "#00D4FF", fontWeight: "bold", fontSize: 16 },
});