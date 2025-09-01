function App() {
  const compras = ["Arroz", "Feijão", "Macarrão"];
  return (
    <div>
      <h1>Aula 17 - Renderização Condicional</h1>
      <Usuario />
      <ListaItens itens={compras} />
      <ListaItens itens={[]} />
    </div>
  );
}