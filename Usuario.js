function Usuario() {
  const [logado, setLogado] = React.useState(false);
  return (
    <div>
      <h2>Status do Usuário:</h2>
      {logado ? <p>Você está logado! 🎉</p> : <p>Você não está logado.</p>}
      <button onClick={() => setLogado(!logado)}>{logado ? "Sair" : "Entrar"}</button>
    </div>
  );
}