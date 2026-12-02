import { useState } from "react";
import {
  Button,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

type Produto = {
  nome: string;
  preco: number;
};

export default function Exercicio06_2() {
  const listaProdutos: Produto[] = [
    { nome: "Água Cristal", preco: 3.5 },
    { nome: "Coca Cola 2L", preco: 14.99 },
    { nome: "Batatinha Chips 140g", preco: 7.9 },
    { nome: "Trento Bites", preco: 8.9 },
    { nome: "Tomate KG", preco: 21.9 },
  ];

  const [nome, setNome] = useState<string>("");
  const [preco, setPreco] = useState<string>("");
  const [novaLista, setNovaLista] = useState<Produto[]>(listaProdutos);
  const [selecionados, setSelecionados] = useState<Produto[]>([]);

  function adicionarProduto() {
    const precoNumerico = Number(preco.replace(",", "."));

    if (!nome.trim() || !preco.trim() || isNaN(precoNumerico)) {
      return;
    }

    const produto: Produto = {
      nome: nome.trim(),
      preco: precoNumerico,
    };

    setNovaLista((anterior) => [...anterior, produto]);
    setNome("");
    setPreco("");
  }

  function removerProduto(prod: Produto) {
    const lista = novaLista.filter((item) => item !== prod);
    setNovaLista(lista);
  }

  function selecionarProduto(prod: Produto) {
    if (selecionados.includes(prod)) {
      setSelecionados(selecionados.filter((item) => item !== prod));
    } else {
      setSelecionados([...selecionados, prod]);
    }
  }

  return (
    <View>
      <TextInput
        value={nome}
        placeholder="Digite o nome "
        onChangeText={setNome}
      />
      <TextInput
        value={preco}
        placeholder="Digite o preço "
        onChangeText={setPreco}
      />
      <Button title="Adicionar" onPress={adicionarProduto} />

      <FlatList
        style={styles.lista}
        data={novaLista}
        renderItem={(item) => {
          const estaSelecionado = selecionados.includes(item.item);

          return (
            <TouchableOpacity
              onPress={() => selecionarProduto(item.item)}
              style={
                estaSelecionado
                  ? [styles.card, styles.selecionado]
                  : styles.card
              }
            >
              <View>
                <Text style={styles.texto}>Nome: {item.item.nome}</Text>
                <Text style={styles.texto}>
                  {" "}
                  Preço: {item.item.preco.toFixed(2)}
                </Text>
              </View>
              <View style={{ justifyContent: "center" }}>
                <Button
                  title="Lixeirinha"
                  color={"red"}
                  onPress={() => {
                    removerProduto(item.item);
                  }}
                />
              </View>
            </TouchableOpacity>
          );
        }}
        ListHeaderComponent={() => (
          <View>
            <Text style={styles.titulo}>Lista de Produtos</Text>
          </View>
        )}
        ListFooterComponent={() => <Text>{novaLista.length} produto(s)</Text>}
        ItemSeparatorComponent={() => <View style={styles.separador}></View>}
        ListEmptyComponent={() => (
          <Text style={styles.texto}>A lista está vazia, não tá vendo?</Text>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  lista: {
    marginBottom: 200,
  },
  card: {
    borderWidth: 2,
    borderRadius: 5,
    padding: 5,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  selecionado: {
    backgroundColor: "lightblue",
  },
  texto: {
    fontSize: 20,
  },
  titulo: {
    fontSize: 30,
    color: "#130074",
  },
  separador: {
    borderWidth: 2,
    borderColor: "red",
    margin: 5,
  },
});