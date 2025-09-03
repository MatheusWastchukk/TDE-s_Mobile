import { useState, useMemo } from 'react';
import { View, Text, TextInput, Button, ScrollView } from 'react-native';

type Point3D = { x: number; y: number; z: number };

function parseNumber(input: string): number {
  const normalized = input.replace(',', '.');
  const value = Number(normalized);
  return Number.isFinite(value) ? value : 0;
}

function calculateDistance(a: Point3D, b: Point3D): number {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const dz = b.z - a.z;
  return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

export default function DistanceScreen() {
  const [ax, setAx] = useState('0');
  const [ay, setAy] = useState('0');
  const [az, setAz] = useState('0');
  const [bx, setBx] = useState('0');
  const [by, setBy] = useState('0');
  const [bz, setBz] = useState('0');
  const [result, setResult] = useState<string>('');

  const a: Point3D = useMemo(() => ({ x: parseNumber(ax), y: parseNumber(ay), z: parseNumber(az) }), [ax, ay, az]);
  const b: Point3D = useMemo(() => ({ x: parseNumber(bx), y: parseNumber(by), z: parseNumber(bz) }), [bx, by, bz]);

  function onCalculate() {
    const value = calculateDistance(a, b);
    setResult(value.toFixed(5));
  }

  const inputStyle = { flex: 1, borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 10 };

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }} style={{ backgroundColor: 'white' }}>
      <View style={{ flex: 1, padding: 16, gap: 16, justifyContent: 'center' }}>
        <Text style={{ fontSize: 20, fontWeight: '600', textAlign: 'center' }}>Distância entre 2 pontos (3D)</Text>
        <Text style={{ textAlign: 'center', color: '#555' }}>
          Informe as coordenadas dos pontos A e B.
        </Text>

        <View style={{ gap: 8 }}>
          <Text style={{ fontWeight: '600' }}>Ponto A</Text>
          <View style={{ gap: 8 }}>
            <Text>Ax (coordenada X do ponto A)</Text>
            <TextInput value={ax} onChangeText={setAx} placeholder="Ex.: 0" keyboardType="numeric" style={inputStyle} />
            <Text>Ay (coordenada Y do ponto A)</Text>
            <TextInput value={ay} onChangeText={setAy} placeholder="Ex.: 0" keyboardType="numeric" style={inputStyle} />
            <Text>Az (coordenada Z do ponto A)</Text>
            <TextInput value={az} onChangeText={setAz} placeholder="Ex.: 0" keyboardType="numeric" style={inputStyle} />
          </View>
        </View>

        <View style={{ gap: 8 }}>
          <Text style={{ fontWeight: '600' }}>Ponto B</Text>
          <View style={{ gap: 8 }}>
            <Text>Bx (coordenada X do ponto B)</Text>
            <TextInput value={bx} onChangeText={setBx} placeholder="Ex.: 0" keyboardType="numeric" style={inputStyle} />
            <Text>By (coordenada Y do ponto B)</Text>
            <TextInput value={by} onChangeText={setBy} placeholder="Ex.: 0" keyboardType="numeric" style={inputStyle} />
            <Text>Bz (coordenada Z do ponto B)</Text>
            <TextInput value={bz} onChangeText={setBz} placeholder="Ex.: 0" keyboardType="numeric" style={inputStyle} />
          </View>
        </View>

        <Button title="Calcular distância" onPress={onCalculate} />

        <View style={{ alignItems: 'center' }}>
          <Text style={{ fontSize: 16 }}>Resultado:</Text>
          <Text style={{ fontSize: 28, fontWeight: '700' }}>
            {result || '-'}
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}