document.getElementById("atividades").addEventListener("change", function () {
  const atividades = document.getElementById("atividades");
  const containerAtividades = document.getElementById("identificacaoAtividades");

  for (let i = 0; i < atividades.options.length; i++) {
    const opcao = atividades.options[i];
    const idParagrafo = `paragrafo-${i}`;
    const paragrafoExistente = document.getElementById(idParagrafo);

    if (opcao.selected && !paragrafoExistente) {
      const paragrafo = document.createElement("p");
      paragrafo.id = idParagrafo;
      paragrafo.textContent = `${opcao.value} - ${opcao.text}`;
      containerAtividades.appendChild(paragrafo);
    } else if (!opcao.selected && paragrafoExistente) {
      paragrafoExistente.parentNode.removeChild(paragrafoExistente);
    }
  }
});

document.getElementById("equipe").addEventListener("change", function () {
  const equipe = document.getElementById("equipe");
  const container = document.getElementById("identificacaoEquipe");

  for (let i = 0; i < equipe.options.length; i++) {
    const opcao = equipe.options[i];
    const idParagrafo = `paragrafoEquipe-${i}`;
    const paragrafoExistente = document.getElementById(idParagrafo);

    if (opcao.selected && !paragrafoExistente) {
      const paragrafo = document.createElement("p");
      paragrafo.id = idParagrafo;
      paragrafo.textContent = `Funcional: ${opcao.value} - ${opcao.text}`;
      container.appendChild(paragrafo);
    } else if (!opcao.selected && paragrafoExistente) {
      paragrafoExistente.parentNode.removeChild(paragrafoExistente);
    }
  }
});

document.getElementById("enviar").addEventListener("click", function (event) {
  event.preventDefault();
  const razaoSocial = document.getElementById("razao-social").value;
  const nomeFantasia = document.getElementById("nome-fantasia").value;
  const cpfCnpj = document.getElementById("cpf-cnpj").value;
  const endereco = document.getElementById("endereco").value;
  const bairro = document.getElementById("bairro").value;
  const municipio = document.getElementById("municipio").value;
  const processo = document.getElementById("processo").value;

  // Processamento de Atividades e Equipe
  var atividadesTexto = "";
  var pAtividades = document.getElementById("identificacaoAtividades").getElementsByTagName("p");
  for (var i = 0; i < pAtividades.length; i++) {
    atividadesTexto += pAtividades[i].textContent + "\n";
  }

  var equipeTexto = "";
  var pEquipe = document.getElementById("identificacaoEquipe").getElementsByTagName("p");
  for (var i = 0; i < pEquipe.length; i++) {
    equipeTexto += pEquipe[i].textContent + "\n";
  }

  // CORREÇÃO: Captura do Objetivo
  var objetivoElement = document.getElementById("objetivo");
  var objetivoValue = objetivoElement.value;
  var objetivoTexto = "";
  const objetivosMap = {
    "LicencaInicial": "Licença Sanitária Inicial",
    "RenovacaodeLicenca": "Renovação de Licença Sanitária",
    "AlteracaodeDados": "Inspeção Sanitária para Alteração de Dados",
    "AberturaCcmei": "Inspeção Sanitária CCMEI",
    "ServicosAmbulantesDeAlimentacao": "Inspeção Sanitária para Serviços Ambulantes de Alimentação",
    "Feirante": "Inspeção Sanitária para Feirante"
  };
  objetivoTexto = objetivosMap[objetivoValue] || "Não especificado";

  // CORREÇÃO: Captura e Formatação da Data
  const valorISO = document.getElementById("periodo").value;
  var dataFormatada = "Não informada";
  if (valorISO) {
    var partes = valorISO.split('-');
    dataFormatada = partes[2] + "/" + partes[1] + "/" + partes[0];
  }




  const contato = document.getElementById("contato").value + "\n";
  // relato
  const relato = document.getElementById("relato").value + "\n";
  const areaVendas = document.getElementById("areaVendas").value;
  const saudeManipulador = document.getElementById("saude-manipulador").value;
  const pcmso = document.getElementById("pcmso").value;
  // CONCATENAÇÃO
  const asseio = document.getElementById("asseio").value;
  const uniformes = document.getElementById("uniformes").value;
  const troca = document.getElementById("troca").value;
  const supervisao = document.getElementById("supervisao").value;
  const touca = document.getElementById("touca").value;
  const sapatos = document.getElementById("sapatos").value;
  const unhas = document.getElementById("unhas").value;
  const adornos = document.getElementById("adornos").value;
  const seguranca = document.getElementById("seguranca").value;
  const epi = document.getElementById("epi").value;
  const risco = document.getElementById("risco").value;
  const corte = document.getElementById("corte").value;
  const atos = document.getElementById("atos").value;
  const responsavel = document.getElementById("responsavel").value;
  const tecnico = document.getElementById("tecnico").value;
  const responsabilidade = document.getElementById("responsabilidade").value;
  const programa = document.getElementById("programa").value;
  const controle = document.getElementById("controle").value;
  const embalagem = document.getElementById("embalagem").value;
  const registro = document.getElementById("registro").value;
  const lotes = document.getElementById("lotes").value;
  const entregadores = document.getElementById("entregadores").value;
  const armazenamento = document.getElementById("armazenamento").value;
  const separadamente = document.getElementById("separadamente").value;
  const adequadamente = document.getElementById("adequadamente").value;
  const paletes = document.getElementById("paletes").value;
  const recipientes = document.getElementById("recipientes").value;
  const resfriamento = document.getElementById("resfriamento").value;
  const refrigeracao = document.getElementById("refrigeracao").value;
  const recomendacao = document.getElementById("recomendacao").value;
  const camaras = document.getElementById("camaras").value;
  const isentos = document.getElementById("isentos").value;
  const armazenados = document.getElementById("armazenados").value;
  const balcoes = document.getElementById("balcoes").value;
  const expositores = document.getElementById("expositores").value;
  var embalagemManipulacao = document.getElementById("embalagemManipulacao")
    .value;
  const panos = document.getElementById("panos").value;

  // CONCATENAÇÃO
  let relatorio = " RELATÓRIO DE INSPEÇÃO " + "\n\n" + "IDENTIFICAÇÃO" + "\n\n";
  relatorio += "Razão Social: " + razaoSocial + "\n";
  relatorio += "Nome Fantasia: " + nomeFantasia + "\n";
  relatorio += "CPF/CNPJ: " + cpfCnpj + "\n";
  relatorio += "Endereço: " + endereco + "\n";
  relatorio += "Bairro: " + bairro + "\n";
  relatorio += "Município: " + municipio + "\n";
  relatorio += "Processo nº: " + processo + "\n";
  relatorio += "Data da Inspeção: " + dataFormatada + "\n";
  relatorio += "Atividades:\n" + atividadesTexto + "\n";


  
  relatorio += "Contato: " + document.getElementById("contato").value + "\n\n";
  relatorio += "Equipe:\n" + equipeTexto + "\n";
  
  relatorio += "Relato: \n" + document.getElementById("relato").value + "\n\n";
  relatorio += "Área de Vendas: " + "\n\n" + areaVendas + "\n\n";
  // inclusão relato/ areaVendas
  relatorio +=
    "HIGIENE E SAÚDE DOS FUNCIONÁRIOS, RESPONSABILIDADE TÉCNICA E CAPACITAÇÃO DE PESSOAL" + "\n\n";

  const pontosOrientados = [];
  
  if (saudeManipulador === "simSaude") {
    relatorio += "HIGIENE E SAÚDE: Saúde comprovada por atestados médicos. Controle registrado conforme legislação.\n\n";
  } else if (saudeManipulador === "naoSaude") {
    pontosOrientados.push("Comprovar a saúde dos manipuladores por meio de atestados médicos (ASO).");
  }
else if (saudeManipulador === "nao-se-aplicasaudeManipulador"){
}

  // inclusão de outros paragrafos relatório
  if (pcmso === "simPcmso") {
    relatorio +=
      "O estabelecimento apresentou Programa de Controle Médico de Saúde Ocupacional (PCMSO) e Programa de Gerenciamento de Risco (PGR)" + "\n\n";
  } else if (pcmso === "naoPcmso") {
    pontosOrientados.push(
      "O estabelecimento deve apresentar Programa de Controle Médico de Saúde Ocupacional (PCMSO) e Programa de Gerenciamento de Risco (PGR)"
    );
  } else if (pcmso === "nao-se-aplicaPcmso") {
  }

  //CONCATENAÇÃO

  relatorio += "Higiene dos funcionários"+"\n\n";

  let simHigiene = [];
  let naoHigiene = [];

  if (asseio === "simHigiene") {
    simHigiene.push("asseio pessoal");
  } else if (asseio === "naoHigiene") {
    naoHigiene.push("asseio pessoal");
  }

  if (uniformes === "simHigiene") {
    simHigiene.push("uniformes compatíveis");
  } else if (uniformes === "naoHigiene") {
    naoHigiene.push("uniformes compatíveis");
  }
  if (troca === "simHigiene") {
    simHigiene.push(
      "trocados diariamente e usados exclusivamente nas dependências internas do estabelecimento"
    );
  } else if (troca === "naoHigiene") {
    naoHigiene.push(
      "trocados diariamente e usados exclusivamente nas dependências internas do estabelecimento"
    );
  }
  if (supervisao === "simHigiene") {
    simHigiene.push(
      "e são supervisionados e capacitados periodicamente em higiene pessoal, em manipulação higiênica dos alimentos e em doenças transmitidas por alimentos. A capacitação é comprovada mediante documentação"
    );
  } else if (supervisao === "naoHigiene") {
    naoHigiene.push(
      "e devem ser supervisionados e capacitados periodicamente em higiene pessoal, em manipulação higiênica dos alimentos e em doenças transmitidas por alimentos. A capacitação deve ser comprovada mediante documentação"
    );
  }

  if (simHigiene.length > 0) {
    relatorio +=
      "Os manipuladores apresentam " + simHigiene.join(", ")+"."+ "\n\n";
  }

  if (naoHigiene.length > 0) {
    pontosOrientados.push(
      "Os manipuladores devem apresentar " + naoHigiene.join(", ")
     + ".");
  }

  //CONCATENAÇÃO
  // concatenação asseio
  let simAsseio = [];
  let naoAsseio = [];

  if (touca === "simAsseio") {
    simAsseio.push(
      "cabelos presos e protegidos por redes, toucas ou outro acessório apropriado para esse fim"
    );
  } else if (touca==="naoAsseio") {
    naoAsseio.push(
      "cabelos presos e protegidos por redes, toucas ou outro acessório apropriado para esse fim"
    );
  }

  if (sapatos==="simAsseio") {
    simAsseio.push(
      "sapatos fechados, antiderrapantes, em boas condições de higiene e conservação, botas de borracha e luva nitrílica de cano longo para a limpeza e higienização do estabelecimento ou quando necessário"
    );
  } else if (sapatos==="naoAsseio") {
    naoAsseio.push(
      "sapatos fechados, antiderrapantes, em boas condições de higiene e conservação, botas de borracha e luva nitrílica para a limpeza e higienização do estabelecimento ou quando necessário"
    );
  }
  if (unhas ==="simAsseio") {
    simAsseio.push("unhas estão curtas, sem esmalte ou base");
  } else if (unhas === "naoAsseio") {
    naoAsseio.push("unhas estão curtas, sem esmalte ou base");
  }

  if (adornos === "simAsseio") {
    simAsseio.push(
      "não utilizam adornos pessoais e nem maquiagem durante a manipulação"
    );
  } else if (unhas === "naoAsseio") {
    naoAsseio.push(
      "não devem utilizar adornos pessoais e nem maquiagem durante a manipulação"
    );
  }

  if (simAsseio.length > 0) {
    relatorio +=
      "Os manipuladores usam " + simAsseio.join(", ") + "." + "\n\n";
  }

  if (naoAsseio.length > 0) {
    pontosOrientados.push(
      "Os manipuladores devem usar " + naoAsseio.join(", ")
     + ".");
  }

  // concatenação asseio

  // CONCATENÇÃO SEGURANÇA
  let simSeguranca = [];
  let naoSeguranca = [];

  if (seguranca === "simSeguranca") {
    simSeguranca.push(
      "de equipamentos de proteção individual (EPI), em local de fácil acesso, limpos e em bom estado de conservação, em número suficiente e em tamanhos adequados, considerando-se o quadro de funcionários e visitantes e as atividades desenvolvidas no local." +
        "\n\n"
    );
  } else if (seguranca === "naoSeguranca") {
    naoSeguranca.push(
      "de equipamentos de proteção individual (EPI), em local de fácil acesso, limpos e em bom estado de conservação, em número suficiente e em tamanhos adequados, considerando-se o quadro de funcionários e visitantes e as atividades desenvolvidas no local." +
        "\n\n"
    );
  }

  if (epi === "simSeguranca") {
    simSeguranca.push(
    "Os responsáveis pelas câmaras frias ou que alternem entre os ambientes quente e frio, além das botas impermeáveis, fazem uso de blusas, capa com capuz e luvas."
    );
  } else if (epi === "naoSeguranca") {
    naoSeguranca.push(
    "Os responsáveis pelas câmaras frias ou que alternem entre os ambientes quente e frio, além das botas impermeáveis, devem fazer uso de blusas, capa com capuz e luvas."
    );
  }
  if (risco === "simSeguranca") {
    simSeguranca.push(
      "Não são utilizadas luvas descartáveis de borracha, látex ou plástico em procedimentos de cocção ou durante a operação de máquinas ou equipamentos que possam acarretar riscos de acidentes."
    );
  } else if (risco === "naoSeguranca") {
    naoSeguranca.push(
      "Não devem ser utilizadas luvas descartáveis de borracha, látex ou plástico em procedimentos de cocção ou durante a operação de máquinas ou equipamentos que possam acarretar riscos de acidentes."
    );
  }

  if (corte === "simSeguranca") {
    simSeguranca.push(
      "Nos procedimentos de corte e desossa, são utilizadas luvas de malha de aço e nos procedimentos que envolvam calor, como cozimento em fornos, são utilizadas luvas térmicas."
    );
  } else if (risco === "naoSeguranca") {
    naoSeguranca.push(
      "Nos procedimentos de corte e desossa, devem ser utilizadas luvas de malha de aço e nos procedimentos que envolvam calor, como cozimento em fornos, são utilizadas luvas térmicas."
    );
  }

  if (simSeguranca.length > 0) {
    relatorio += "A empresa dispõe "+ simSeguranca.join(",");
  }

  if (naoSeguranca.length > 0) {
    pontosOrientados.push(
      "A empresa deve dispor "+ naoSeguranca.join(",")
    );
  }

  // CONCATENAÇÃO SEGURANÇA

  if (atos === "simAtos") {
    relatorio +=
      "Durante a manipulação dos alimentos não são praticados atos que possam contaminar o alimento." + "\n\n";
  } else if (atos === "naoAtos") {
    pontosOrientados.push(
      "Durante a manipulação dos alimentos não devem ser praticados atos que possam contaminar os alimentos."
    );
  } else if (atos === "nao-se-aplicaAtos") {
  }

  
    relatorio += "Responsabilidade Técnica e Capacitação de Pessoal" + "\n\n";
if (responsavel === "simResponsavelProprietario") {
    relatorio +=
      "O responsável pelas atividades de manipulação dos alimentos é o proprietário, devidamente capacitado e é comprovadamente submetido a curso, que aborda os temas como contaminantes alimentares, doenças transmitidas por alimentos, manipulação higiênica dos alimentos e boas práticas." + "\n\n";
  } 
else if (responsavel === "simResponsavelFuncionario") {
relatorio +=
      "O responsável pelas atividades de manipulação dos alimentos é o funcionário designado, devidamente capacitado e é comprovadamente submetido a curso, que aborda os temas como contaminantes alimentares, doenças transmitidas por alimentos, manipulação higiênica dos alimentos e boas práticas." + "\n\n";
  } 
else if (responsavel === "naoResponsavel") {
    pontosOrientados.push(
      "O responsável pelas atividades de manipulação dos alimentos deve ser devidamente capacitado e comprovadamente submetido a curso, que aborda os temas como contaminantes alimentares, doenças transmitidas por alimentos, manipulação higiênica dos alimentos e boas práticas."
    );
  } else if (responsavel === "nao-se-aplicaResponsavel") {
  }

  if (tecnico === "simTecnico") {
    relatorio +=
      "Conta com um responsável técnico inscrito no órgão fiscalizador de sua profissão, cuja categoria profissional é competente e regulamentada para a área de alimentos." + "\n\n";
  } else if (tecnico === "naoTecnico") {
    pontosOrientados.push(
      "O estabelecimento deve contar com um responsável técnico inscrito no órgão fiscalizador de sua profissão, cuja categoria profissional é competente e regulamentada para a área de alimentos."
    );
  } else if (tecnico === "nao-se-aplicaTecnico") {
  }

  if (responsabilidade === "simResponsabilidadeProprietario") {
    relatorio +=
      "No estabelecimento não se exige Responsável Técnico profissional, a responsabilidade pela elaboração, implantação e manutenção de Boas Práticas está a cargo do proprietário e conta com funcionário capacitado, que trabalha efetivamente no local, acompanha integralmente o processo de produção e implementa os parâmetros e critérios estabelecidos no Manual de Boas Práticas e POP’S. Este funcionário possui comprovação do curso de capacitação em Boas Práticas oferecido por instituição de ensino ou qualificação profissional, cujo conteúdo programático aborda os temas mínimos preconizados em legislação." + "\n\n";
  } else if (responsabilidade === "simResponsabilidadeAssessoria") {
    relatorio +=
      "No estabelecimento não se exige Responsável Técnico profissional, a responsabilidade pela elaboração, implantação e manutenção de Boas Práticas está a cargo de assessoria de nutrição e conta com funcionário capacitado, que trabalha efetivamente no local, acompanha integralmente o processo de produção e implementa os parâmetros e critérios estabelecidos no Manual de Boas Práticas e POP’S. Este funcionário possui comprovação do curso de capacitação em Boas Práticas oferecido por instituição de ensino ou qualificação profissional, cujo conteúdo programático aborda os temas mínimos preconizados em legislação." + "\n\n";
  } else if (responsabilidade === "naoResponsabilidade") {
    pontosOrientados.push(
      "No estabelecimento não se exige Responsável Técnico profissional,  porém a responsabilidade pela elaboração, implantação e manutenção de Boas Práticas deve estar a cargo do proprietário ou assessoria de nutrição  e contar com funcionário capacitado, que trabalha efetivamente no local, acompanha integralmente o processo de produção e implementa os parâmetros e critérios estabelecidos no Manual de Boas Práticas e POP’S. Este funcionário deve possuir comprovação do curso de capacitação em Boas Práticas oferecido por instituição de ensino ou qualificação profissional , cujo conteúdo programático aborda os temas mínimos preconizados em legislação."
    );
  } else if (responsabilidade === "nao-se-aplicaResponsabilidade") {
  }

  if (programa === "simPrograma") {
    relatorio +=
      "O estabelecimento de comércio ou serviço de alimentos possui programa de capacitação de pessoal em Boas Práticas, mantendo em arquivo o registro nominal da participação dos funcionários que é realizada na admissão de novos funcionários ou sempre que necessário." + "\n\n";
  } else if (programa === "naoPrograma") {
    pontosOrientados.push(
      "O estabelecimento de comércio ou serviço de alimentos deve possuir programa de capacitação de pessoal em Boas Práticas, mantendo em arquivo o registro nominal da participação dos funcionários que deve ser realizada na admissão de novos funcionários ou sempre que necessário."
    );
  } else if (programa === "nao-se-aplicaPrograma") {
  }

  relatorio += "QUALIDADE SANITÁRIA DA MANIPULAÇÃO DE ALIMENTOS" + "\n\n";

  relatorio += "RECEPÇÃO E CONTROLE DE MERCADORIAS" + "\n\n";

  if (controle === "simControle") {
    relatorio +=
      "A recepção das mercadorias ocorre em área exclusiva para este fim, protegidas de chuva, sol, poeira e livre de materiais ou equipamentos inservíveis e são adotadas medidas para evitar que os insumos recebidos contaminem o alimento preparado." + "\n\n";
  } else if (controle === "naoControle") {
    pontosOrientados.push(
      "A recepção das mercadorias deve ocorre em área exclusiva para este fim,  protegidas de chuva, sol, poeira e livre de materiais ou equipamentos inservíveis e devem ser adotadas medidas para evitar que os insumos recebidos contaminem o alimento preparado."
    );
  } else if (controle === "nao-se-aplicaControle") {
  }
  relatorio += "Matérias-Primas, Ingredientes e embalagens" + "\n\n";

  if (embalagem === "simEmbalagem") {
    relatorio +=
      "As embalagens de matérias-primas, ingredientes, alimentos industrializados ou prontos para consumo se apresentam limpas e íntegras e os dizeres de rotulagem são conferidos no ato do recebimento, além das avaliações quantitativas, qualitativas e sensoriais dos produtos de acordo com os padrões de identidade qualidade definidos." + "\n\n";
  } else if (embalagem === "naoEmbalagem") {
    pontosOrientados.push(
      "As embalagens de matérias-primas, ingredientes, alimentos industrializados ou prontos para consumo devem ser apresentar limpas e íntegras e os dizeres de rotulagem devem ser conferidos no ato do recebimento, além das avaliações quantitativas, qualitativas e sensoriais dos produtos de acordo com os padrões de identidade qualidade definidos."
    );
  } else if (embalagem === "nao-se-aplicaEmbalagem") {
  }

  if (registro === "simRegistro") {
    relatorio +=
      "São registradas em planilhas próprias as temperaturas dos produtos alimentícios que necessitam de condições especiais de conservação no momento do recebimento e também no armazenamento." + "\n\n";
  } else if (registro === "naoRegistro") {
    pontosOrientados.push(
      "Devem ser registradas em planilhas próprias as temperaturas dos produtos alimentícios que necessitam de condições especiais de conservação no momento do recebimento e também no armazenamento."
    );
  } else if (registro === "nao-se-aplicaRegistro") {
  }

  if (lotes === "simLotes") {
    relatorio +=
      "Os lotes das matérias-primas, dos ingredientes ou das embalagens reprovados ou com prazos de validade vencidos são imediatamente devolvidos ao fornecedor e, na impossibilidade, são devidamente identificados e armazenados separadamente determinando a destinação final dos mesmos." + "\n\n";
  } else if (lotes === "naoLotes") {
    pontosOrientados.push(
      "Os lotes das matérias-primas, dos ingredientes ou das embalagens reprovados ou com prazos de validade vencidos devem ser imediatamente devolvidos ao fornecedor e, na impossibilidade, devem ser devidamente identificados e armazenados separadamente determinando a destinação final dos mesmos"
    );
  } else if (lotes === "nao-se-aplicaRegistro") {
  }

  if (entregadores === "simEntregadores") {
    relatorio +=
      "Os entregadores de matérias-primas, ingredientes, embalagens, alimentos industrializados ou prontos para consumo, assim como seus veículos de transporte se apresentam em condições de higiene." + "\n\n";
  } else if (entregadores === "naoEntregadores") {
    pontosOrientados.push(
      "Os entregadores de matérias-primas, ingredientes, embalagens, alimentos industrializados ou prontos para consumo, assim como seus veículos de transporte devem se apresentar em condições de higiene."
    );
  } else if (entregadores === "nao-se-aplicaEntregadores") {
  }
  relatorio += "Armazenamento de Produtos" + "\n\n";
  // concatenação armazenamento
  let simArmazenamento = [];
  let naoArmazenamento = [];

  if (armazenamento === "simArmazenamento") {
    simArmazenamento.push(
      "são armazenados em local limpo e organizado, ventilado, sem receber luz solar direta, livre de entulho ou material tóxico. Estão separados de acordo com as características intrínsecas do alimento e as recomendações do produtor de forma a garantir proteção contra contaminantes.");
  } else if (armazenamento === "naoArmazenamento") {
    naoArmazenamento.push(
      "devem ser armazenados em local limpo e organizado, ventilado, sem receber luz solar direta, livre de entulho ou material tóxico, e de acordo com as características intrínsecas do alimento e as recomendações do produtor de forma a garantir proteção contra contaminantes.");
  }

  if (separadamente === "simArmazenamento") {
    simArmazenamento.push(
      "Estão acondicionados separadamente os alimentos, os materiais de limpeza, embalagens e descartáveis." +
        "\n\n"
   );
  } else if (separadamente === "naoArmazenamento") {
    naoArmazenamento.push(
      "Devem estar acondicionados separadamente os alimentos, os materiais de limpeza, embalagens e descartáveis. " +
        "\n\n"
    );
  }
  if (adequadamente === "simArmazenamento") {
    simArmazenamento.push("Seu armazenamento é adequado e estão identificados, sendo que sua utilização respeita o prazo de validade." +
        "\n\n"
    );
  } else if (armazenamento === "naoArmazenamento") {
    naoArmazenamento.push("Seu armazenamento deve estar adequado e devem estar identificados, sendo que sua utilização deve respeitar o prazo de validade." +
        "\n\n"
    );
  }

  if (paletes === "simArmazenamento") {
    simArmazenamento.push("Os alimentos, matérias primas, os ingredientes e as embalagens ou recipientes com alimentos, estão armazenados sobre paletes, prateleiras e/ou estrados, e estes mantêm a distância necessária do forro, das paredes e do piso, para garantir adequada ventilação, limpeza e quando for o caso, a desinfecção do local ou a circulação de pessoas. Os paletes, prateleiras e/ou estrados são de material liso, resistente, impermeável e lavável." +
        "\n\n"
    );
  } else if (paletes === "naoArmazenamento") {
    naoArmazenamento.push("Os alimentos, matérias primas, os ingredientes e as embalagens ou recipientes com alimentos, devem estar armazenados sobre paletes, prateleiras e/ou estrados, e estes devem manter a distância necessária do forro, das paredes e do piso, para garantir adequada ventilação, limpeza e quando for o caso, a desinfecção do local ou a circulação de pessoas. Os paletes, prateleiras e/ou estrados devem ser de material liso, resistente, impermeável e lavável." +
        "\n\n"
    );
  }

  if (recipientes === "simArmazenamento") {
    simArmazenamento.push(
      "Matérias primas e ingredientes que sofreram fracionamento ou foram transferidos de suas embalagens originais, são manipulados com utensílio exclusivo e acondicionados em recipientes adequados, identificados com o rótulo original, ou através de etiquetas." +
        "\n\n"
    );
  } else if (recipientes === "naoArmazenamento") {
    naoArmazenamento.push(
      "Matérias primas e ingredientes que sofreram fracionamento ou foram transferidos de suas embalagens originais, devem ser manipulados com utensílio exclusivo e acondicionados em recipientes adequados, identificados com o rótulo original, ou através de etiquetas." +
        "\n\n"
    );
  }

  if (resfriamento === "simArmazenamento") {
    simArmazenamento.push("Alimentos preparados crus, manipulados, parcialmente cozidos, ou prontos para o consumo, são armazenados sob refrigeração, em volumes que permitem seu adequado resfriamento, protegidos e identificados com, no mínimo, as seguintes informações: designação, data de preparo e prazo de validade." +
        "\n\n"
    );
  } else if (resfriamento === "naoArmazenamento") {
    naoArmazenamento.push("Alimentos preparados crus, manipulados, parcialmente cozidos, ou prontos para o consumo, devem ser armazenados sob refrigeração, em volumes que permitam seu adequado resfriamento, protegidos e identificados com, no mínimo, as seguintes informações: designação, data de preparo e prazo de validade." +
        "\n\n"
    );
  }

  if (simArmazenamento.length > 0) {
    relatorio +=
      "Os alimentos "+ simArmazenamento.join("");
  }

  if (naoArmazenamento.length > 0) {
    pontosOrientados.push("Os alimentos "+ naoArmazenamento.join(""));
  }
  relatorio += "Equipamentos de refrigeração e freezer" + "\n\n";

  if (refrigeracao === "simRefrigeracao") {
    relatorio +=
      "Os equipamentos de refrigeração e freezers se apresentam em bom estado de conservação e higiene e adequados quanto ao volume de produto armazenado. " + "\n\n";
  } else if (refrigeracao === "naoRefrigeracao") {
    pontosOrientados.push(
      "Os equipamentos de refrigeração e freezers devem se apresentar em bom estado de conservação e higiene e adequados quanto ao volume de produto armazenado. "
    );
  } else if (refrigeracao === "nao-se-aplicaRefrigeracao") {
  }

  if (recomendacao === "simRecomendacao") {
    relatorio +=
      "As temperaturas de armazenamento de produtos industrializados, sob congelamento e sob refrigeração, obedecem às recomendações dos fabricantes indicadas nos rótulos. Na ausência destas informações e também para alimentos preparados no estabelecimento, são usadas as recomendações em legislação. " + "\n\n";
  } else if (recomendacao === "recomendacao") {
    pontosOrientados.push(
      "As temperaturas de armazenamento de produtos industrializados,sob congelamento e sob refrigeração devem obedecer às recomendações dos fabricantes indicadas nos rótulos. Na ausência destas informações e também para alimentos preparados no estabelecimento, devem ser usadas as recomendações em legislação. "
    );
  } else if (recomendacao === "nao-se-aplicaRecomendacao") {
  }
  relatorio += "Câmaras Frias" + "\n\n";
  if (camaras === "simCamaras") {
    relatorio +=
      "Os equipamentos são revestidos de material lavável, impermeável e resistente e estavam em bom estado de conservação e higiene. Possui termômetro externo para medir a temperatura e dispositivo de segurança para abertura interna. " + "\n\n";
  } else if (camaras === "naoCamaras") {
    pontosOrientados.push(
      "Os equipamentos devem ser revestidos de material lavável, impermeável e resistente e estar em bom estado de conservação e higiene. Devem possuir termômetro externo para medir a temperatura e dispositivo de segurança para abertura interna. "
    );
  } else if (camaras === "nao-se-aplicaCamaras") {
  }

  if (isentos === "simIsentos") {
    relatorio += "Os equipamentos estão isentos de grelhas e ralos. " + "\n\n";
  } else if (isentos === "naoIsentos") {
    pontosOrientados.push(
      "Os equipamentos devem estar isentos de grelhas e ralos. "
    );
  } else if (isentos === "nao-se-aplicaIsentos") {
  }

  if (armazenados === "simArmazenados") {
    relatorio +=
      "Os produtos estavam adequadamente organizados, armazenados e protegidos sobre as prateleiras e paletes, devidamente identificados e estocados sem contato com os condensadores . " + "\n\n";
  } else if (armazenados === "naoArmazenados") {
    pontosOrientados.push(
      "Os produtos devem estar adequadamente organizados, armazenados e protegidos sobre as prateleiras e paletes, devidamente identificados e estocados sem contato com os condensadores . "
    );
  } else if (armazenados === "nao-se-aplicaArmazenados") {
  }

  relatorio += "Ilhas, Balcões e Prateleiras de Vendas" + "\n\n";

  if (balcoes === "simBalcoes") {
    relatorio +=
      "Os equipamentos de refrigeração/congelamento (ilhas e balcões expositores) estão regulados de acordo com as necessidades e tipos de alimentos armazenados, e a recomendação do fabricante, mantendo sempre a temperatura adequada para o alimento que exige a menor temperatura para sua conservação. As embalagens dos alimentos se apresentam íntegras, de identificação visível e com os dados necessários para garantir a rastreabilidade e a validade dos produtos. " + "\n\n";
  } else if (balcoes === "naoBalcoes") {
    pontosOrientados.push(
      "Os equipamentos de refrigeração/congelamento (ilhas e balcões expositores) devem estar regulados de acordo com as necessidades e tipos de alimentos armazenados, e a recomendação do fabricante, mantendo sempre a temperatura adequada para o alimento que exige a menor temperatura para sua conservação. As embalagens dos alimentos devem se  apresentar íntegras, de identificação visível e com os dados necessários para garantir a rastreabilidade e a validade dos produtos. "
    );
  } else if (balcoes === "nao-se-aplicaBalcoes") {
  }

  if (expositores === "simExpositores") {
    relatorio +=
      "As ilhas, balcões e prateleiras expositoras se apresentavam devidamente higienizadas no momento da vistoria e, todos os equipamentos, móveis e utensílios desta área encontravam-se em bom estado de conservação e higiene. " + "\n\n";
  } else if (expositores === "naoExpositores") {
    pontosOrientados.push(
      "As ilhas, balcões e prateleiras expositoras devem estar devidamente higienizadas e todos os equipamentos, móveis e utensílios desta área devem se apresentar em bom estado de conservação e higiene. "
    );
  } else if (expositores === "nao-se-aplicaExpositores") {
  }
  relatorio += "MANIPULAÇÃO DE ALIMENTOS" + "\n\n";

  relatorio += "Áreas de Manipulação" + "\n\n";
  var embalagemManipulacao = document.getElementById("embalagemManipulacao")
    .value;

  if (embalagemManipulacao === "simEmbalagemManipulacao") {
    relatorio +=
      "As embalagens dos ingredientes utilizados nas preparações são adequadamente fechadas após o uso, e armazenadas de acordo com as recomendações do fabricante. " + "\n\n";
  } else if (embalagemManipulacao === "naoEmbalagemManipulacao") {
    pontosOrientados.push(
      "As embalagens dos ingredientes utilizados nas preparações devem ser adequadamente fechadas após o uso, e armazenadas de acordo com as recomendações do fabricante. "
    );
  } else if (embalagemManipulacao === "nao-se-aplicaEmbalagemManipulacao") {
  }

  if (panos === "simPanos") {
    relatorio +=
      "Não são utilizados panos convencionais ou panos de prato para secagem das mãos e utensílios. ";
  } else if (panos === "naoPanos") {
    pontosOrientados.push(
      "Não devem ser utilizados panos convencionais ou panos de prato para secagem das mãos e utensílios. "
    );
  } else if (panos === "nao-se-aplicaPanos") {
  }

  const abrasivos = document.getElementById("abrasivos").value;

  if (abrasivos === "simAbrasivos") {
    relatorio +=
      "Escovas de metal, lã de aço ou outros materiais abrasivos na limpeza de equipamentos e utensílios também não são utilizados." + "\n\n";
  } else if (abrasivos === "naoAbrasivos") {
    pontosOrientados.push(
      "Escovas de metal, lã de aço ou outros materiais abrasivos na limpeza de equipamentos e utensílios também não são utilizados."
    );
  } else if (abrasivos === "nao-se-aplicaAbrasivos") {
  }
  const lixeira = document.getElementById("lixeira").value;

  if (lixeira === "simLixeira") {
    relatorio +=
      "Possui lixeiras com tampa e de acionamento por pedal em pontos estratégicos, dentro de cada área de manipulação." + "\n\n";
  } else if (lixeira === "naoLixeira") {
    pontosOrientados.push(
      "Deve possuir lixeiras com tampa e de acionamento por pedal em pontos estratégicos, dentro de cada área de manipulação."
    );
  } else if (lixeira === "nao-se-aplicaLixeira") {
  }

  const planilhas = document.getElementById("planilhas").value;

  if (planilhas === "simPlanilhas") {
    relatorio +=
      "As temperaturas são controladas através de planilhas." + "\n\n";
  } else if (planilhas === "naoPlanilhas") {
    pontosOrientados.push(
      "As temperaturas devem ser controladas através de planilhas."
    );
  } else if (planilhas === "nao-se-aplicaPlanilhas") {
  }

  let simLavatorios = [];
  let naoLavatorios = [];

  const lavatorios = document.getElementById("lavatorios").value;

  if (lavatorios === "simLavatorios") {
    simLavatorios.push(
      "existem lavatórios exclusivos para a higiene das mãos, em posições estratégicas em relação ao fluxo de preparo dos alimentos e, em número suficiente de modo a atender toda a área de preparação"
    );
  } 
else if (lavatorios === "naoLavatorios") {
    naoLavatorios.push(
      "devem existir lavatórios exclusivos para a higiene das mãos, em posições estratégicas em relação ao fluxo de preparo dos alimentos e, em número suficiente de modo a atender toda a área de preparação"
    );
  }

  const sabonete = document.getElementById("sabonete").value;

  if (sabonete === "simLavatorios") {
    simLavatorios.push("possuem sabonete líquido inodoro antisséptico");
  } else if (sabonete === "naoLavatorios") {
    naoLavatorios.push("deve possuir sabonete liquido inodoro antisséptico");
  }

  const papel = document.getElementById("papel").value;

  if (papel === "simLavatorios") {
    simLavatorios.push("toalhas de papel não reciclado");
  } else if (papel === "naoLavatorios") {
    naoLavatorios.push("toalhas de papel não reciclado");
  }

  const coletor = document.getElementById("coletor").value;

  if (coletor === "simLavatorios") {
    simLavatorios.push("com coletor de papel acionado sem contato manual");
  } else if (papel === "naoLavatorios") {
    naoLavatorios.push("com coletor de papel acionado sem contato manual");
  }

  if (simLavatorios.length > 0) {
    relatorio +=
      "Nas áreas de manipulação " + simLavatorios.join(", ") + "." + "\n\n";
  }

  if (naoLavatorios.length > 0) {
    pontosOrientados.push(
      "Nas áreas de manipulação devem haver" + naoLavatorios.join(", ")
     + ".");
  }

  const superficies = document.getElementById("superficies").value;

  if (superficies === "simSuperficies") {
    relatorio +=
      "As superfícies dos equipamentos, móveis e utensílios utilizados na preparação, embalagem, armazenamento, transporte, distribuição e exposição à venda e que, entram em contato com alimentos são de materiais que não transmitem substâncias tóxicas, odores, nem sabores aos alimentos, são lisas, impermeáveis, laváveis e estão isentas de rugosidades, frestas e outras imperfeições que possam comprometer a higienização dos mesmos e serem fontes de contaminação dos alimentos. São mantidas em adequado estado de conservação e higiene por meio de repetidas operações de limpeza, desinfecção e são resistentes à corrosão. " + "\n\n";
  } else if (superficies === "naoSuperficies") {
    relatorio +=
      pontosOrientados.push(
        "As superfícies dos equipamentos, móveis e utensílios utilizados na preparação, embalagem, armazenamento, transporte, distribuição e exposição à venda e que entram em contato com alimentos devem ser de materiais que não transmitem substâncias tóxicas, odores, nem sabores aos alimentos, devem ser lisas, impermeáveis, laváveis e estar isentas de rugosidades, frestas e outras imperfeições que possam comprometer a higienização dos mesmos e serem fontes de contaminação dos alimentos. Devem ser mantidas em adequado estado de conservação e higiene por meio de repetidas operações de limpeza, desinfecção e devem ser resistentes à corrosão. "
      );
  } else if (superficies === "nao-se-aplicaSuperficies") {
  }

  relatorio += "Pré Preparo de Alimentos" + "\n\n";
  const prepreparo = document.getElementById("prepreparo").value;

  if (prepreparo === "simPrepreparo") {
    relatorio +=
      "Os produtos que adentram a área de pré-preparo estão em suas embalagens originais e limpas e é evitado o contato entre alimentos crus, semipreparados e prontos para o consumo. " + "\n\n";
  } else if (prepreparo === "naoPrepreparo") {
    pontosOrientados.push(
      "Os produtos que adentram a área de pré-preparo estão em suas embalagens originais e devem estar limpas e também deve ser evitado o contato entre alimentos crus, semipreparados e prontos para o consumo. "
    );
  } else if (prepreparo === "nao-se-aplicaPrepreparo") {
  }

  // concatenacao
  let simRecomendacaoFabricante = [];
  let naoRecomendacaoFabricante = [];

  const descongelamento = document.getElementById("descongelamento").value;

  if (descongelamento === "simRecomendacaoFabricante") {
    simRecomendacaoFabricante.push(
      "no descongelamento de alimentos, não sendo realizado em temperatura ambiente e após o descongelamento, o produto não é recongelado" +
        "\n\n"
    );
  } else if (descongelamento === "naoRecomendacaoFabricante") {
    naoRecomendacaoFabricante.push(
      "no descongelamento de alimentos, não sendo realizado em temperatura ambiente e após o descongelamento, o produto não deve ser recongelado"
    );
  }

  if (simRecomendacaoFabricante.length > 0) {
    relatorio +=
      "São seguidas as recomendações do fabricante" +
      simRecomendacaoFabricante.join(", ") +
      "." +
      "\n";
  }

  if (naoRecomendacaoFabricante.length > 0) {
    pontosOrientados.push(
      "Devem ser seguidas as recomendações do fabricante" +
        naoRecomendacaoFabricante.join(", ")
     + ".");
  }

  //fim concatenacao

	const dessalgar = document.getElementById("dessalgar").value;

  if (dessalgar === "simRecomendacaoFabricanteDessalgar") {
    relatorio+= 
"As recomendações do fabricante também são seguidas para dessalgar carnes e pescados."
  } else if (dessalgar === "naoRecomendacaoFabricanteDessalgar") {
     pontosOrientados.push(
" As recomendações do fabricante devem ser seguidas para dessalgar carnes e pescados.");
  }
else if (dessalgar === "nao-se-aplicaRecomendacaoFabricanteDessalgar") {
}

  

  const frutas = document.getElementById("frutas").value;

  if (frutas === "simFrutas") {
    relatorio +=
      "As frutas, legumes e as verduras utilizadas em recheios/coberturas e ou prontos para o consumo são lavados e desinfetados com produtos registrados no Ministério da Saúde e os procedimentos para a lavagem e a desinfecção são adequados. Sua manipulação é realizada com as mãos higienizadas ou com o uso de utensílios." + "\n\n";
  } else if (frutas === "naoFrutas") {
    pontosOrientados.push(
      "As frutas, legumes e as verduras utilizadas em recheios/coberturas e ou prontos para o consumo devem ser lavados e desinfetados com produtos registrados no Ministério da Saúde e os procedimentos para a lavagem e a desinfecção devem estar  adequados.  Sua manipulação deve ser realizada com as mãos higienizadas ou com o uso de utensílios."
    );
  } else if (frutas === "nao-se-aplicaFrutas") {
  }

 
  const ingredientes = document.getElementById("ingredientes").value;

  relatorio += "Preparo de Alimentos" + "\n\n";

  if (ingredientes === "simIngredientes") {
    relatorio +=
      "As matérias-primas, os ingredientes e as embalagens utilizados para preparação do alimento estão em condições higiênico-sanitárias adequadas e em conformidade com a legislação específica, incluindo a adequada limpeza das embalagens primárias das matérias-primas e dos ingredientes, minimizando o risco de contaminação." + "\n\n";
  } else if (ingredientes === "naoIngredientes") {
    pontosOrientados.push(
      "As matérias-primas, os ingredientes e as embalagens utilizados para preparação do alimento devem estar em condições higiênico-sanitárias adequadas e em conformidade com a legislação específica, incluindo a adequada limpeza das embalagens primárias das matérias-primas e dos ingredientes, minimizando o risco de contaminação."
    );
  } else if (ingredientes === "nao-se-aplicaIngredientes") {
  }

  const cruzada = document.getElementById("cruzada").value;

  if (cruzada === "simCruzada") {
    relatorio +=
      "Durante a preparação dos alimentos, são adotadas medidas a fim de minimizar o risco de contaminação cruzada. É evitado o contato direto ou indireto entre alimentos crus, semipreparados e prontos para o consumo." + "\n\n";
  } else if (cruzada === "naoCruzada") {
    pontosOrientados.push(
      "Durante a preparação dos alimentos, devem ser adotadas medidas a fim de minimizar o risco de contaminação cruzada. Deve ser evitado o contato direto ou indireto entre alimentos crus, semipreparados e prontos para o consumo."
    );
  } else if (cruzada === "nao-se-aplicaCruzada") {
  }

  const quantitativo = document.getElementById("quantitativo").value;

  if (quantitativo === "simQuantitativo") {
    relatorio +=
      "O quantitativo de funcionários, equipamentos, móveis e ou utensílios disponíveis são compatíveis com volume, diversidade e complexidade das preparações alimentícias." + "\n\n";
  } else if (quantitativo === "naoQuantitativo") {
    pontosOrientados.push(
      "O quantitativo de funcionários, equipamentos, móveis e ou utensílios disponíveis devem ser compatíveis com volume, diversidade e complexidade das preparações alimentícias."
    );
  } else if (quantitativo === "nao-se-aplicaQuantitativo") {
  }

  const pereciveis = document.getElementById("pereciveis").value;

  if (pereciveis === "simPereciveis") {
    relatorio +=
      "As matérias-primas e os ingredientes caracterizados como produtos perecíveis são expostos à temperatura ambiente somente pelo tempo mínimo necessário para a preparação do alimento, a fim de não comprometer a qualidade higiênico-sanitária do alimento preparado." + "\n\n";
  } else if (pereciveis === "naoPereciveis") {
    pontosOrientados.push(
      "As matérias-primas e os ingredientes caracterizados como produtos perecíveis devem ser expostos à temperatura ambiente somente pelo tempo mínimo necessário para a preparação do alimento, a fim de não comprometer a qualidade higiênico-sanitária do alimento preparado."
    );
  } else if (pereciveis === "nao-se-aplicaPereciveis") {
  }

  const totalidade = document.getElementById("totalidade").value;

  if (totalidade === "simTotalidade") {
    relatorio +=
      "Quando as matérias-primas, ingredientes não são utilizados em sua totalidade e os alimentos preparados são armazenados sob refrigeração, são adequadamente acondicionados e identificados com, no mínimo, as informações de designação do produto, data de fracionamento e prazo de validade após a abertura ou retirada da embalagem original." + "\n\n";
  } else if (totalidade === "naoTotalidade") {
    pontosOrientados.push(
      "Quando as matérias-primas, ingredientes não são utilizados em sua totalidade e os alimentos preparados, armazenados sob refrigeração, devem ser adequadamente acondicionados e identificados com, no mínimo, as informações de designação do produto, data de fracionamento e prazo de validade após a abertura ou retirada da embalagem original."
    );
  } else if (totalidade === "nao-se-aplicaTotalidade") {
  }

  const termico = document.getElementById("termico").value;

  if (termico === "simTermico") {
    relatorio +=
      "O tratamento térmico garante que todas as partes do alimento atinjam a temperatura adequada conforme legislação ou as combinações de tempo e temperatura desde que sejam suficientes para assegurar a qualidade higiênico-sanitária dos alimentos." + "\n\n";
  } else if (termico === "naoTermico") {
    pontosOrientados.push(
      "O tratamento térmico deve garantir que todas as partes do alimento atinjam a temperatura adequada conforme legislação ou as combinações de tempo e temperatura desde que sejam suficientes para assegurar a qualidade higiênico-sanitária dos alimentos."
    );
  } else if (termico === "nao-se-aplicaTermico") {
  }

  const fritura = document.getElementById("fritura").value;

  if (fritura === "simFritura") {
    relatorio +=
      "Para os alimentos submetidos à fritura, além dos controles estabelecidos para um tratamento térmico, há medidas que garantem que o óleo e a gordura utilizados não constituem fonte de contaminação química do alimento preparado, não ultrapassando a temperatura especificada em legislação e sendo substituídos imediatamente sempre que são visualizadas alterações evidentes das características físico-químicas ou sensoriais, tais como aroma e sabor, e formação intensa de espuma e fumaça." + "\n\n";
  } else if (fritura === "naoFritura") {
    pontosOrientados.push(
      "Para os alimentos submetidos à fritura, além dos controles estabelecidos para um tratamento térmico, deve haver medidas que garantam que o óleo e a gordura utilizados não constituam fonte de contaminação química do alimento preparado, não ultrapassando a temperatura especificada em legislação e sendo substituídos imediatamente sempre que forem visualizadas alterações evidentes das características físico-químicas ou sensoriais, tais como aroma e sabor, e formação intensa de espuma e fumaça."
    );
  } else if (fritura === "nao-se-aplicaFritura") {
  }

  const oleo = document.getElementById("oleo").value;

  if (oleo === "simOleo") {
    relatorio +=
      "O estabelecimento não descarta o óleo em rede de esgotos ou em águas pluviais e os resíduos de óleos de fritura e inservíveis são coletados por empresas especializadas na reciclagem e na fabricação de biodiesel, sabões e tintas." + "\n\n";
  } else if (oleo === "naoOleo") {
    pontosOrientados.push(
      "O estabelecimento não deve descartar o óleo em rede de esgotos ou em águas pluviais, os resíduos de óleos de fritura e inservíveis são coletados por empresas especializadas na reciclagem e na fabricação de biodiesel, sabões e tintas."
    );
  } else if (oleo === "nao-se-aplicaOleo") {
  }

  const congelados = document.getElementById("congelados").value;

  if (congelados === "simCongelados") {
    relatorio +=
      "Os alimentos congelados, antes do tratamento térmico, sofrem descongelamento, sob refrigeração, conduzido de forma a evitar que as áreas superficiais dos alimentos mantenham condições favoráveis à multiplicação microbiana e a fim de garantir a adequada penetração do calor. Quando os alimentos não são utilizados imediatamente não são recongelados. Excetuam-se os casos em que o fabricante do alimento recomenda que o mesmo seja submetido ao tratamento térmico ainda congelado, sendo seguidas as orientações constantes da rotulagem." + "\n\n";
  } else if (congelados === "naoCongelados") {
    pontosOrientados.push(
      "Os alimentos congelados, antes do tratamento térmico, devem sofrer  descongelamento, sob refrigeração, conduzido de forma a evitar que as áreas superficiais dos alimentos mantenham condições favoráveis à multiplicação microbiana e a fim de garantir a adequada penetração do calor. Quando os alimentos não forem utilizados imediatamente não devem ser recongelados. Excetuam-se os casos em que o fabricante do alimento recomenda que o mesmo seja submetido ao tratamento térmico ainda congelado, sendo seguidas as orientações constantes da rotulagem."
    );
  } else if (congelados === "nao-se-aplicaCongelados") {
  }

  const coccao = document.getElementById("coccao").value;

  if (coccao === "simCoccao") {
    relatorio +=
      "Após serem submetidos à cocção, os alimentos preparados são mantidos em condições adequadas de tempo e de temperatura e, para sua conservação sob refrigeração ou congelamento, são previamente submetidos ao processo adequado de resfriamento, minimizando o risco de contaminação cruzada e a multiplicação microbiana." + "\n\n";
  } else if (coccao === "naoCoccao") {
    pontosOrientados.push(
      "Após serem submetidos à cocção, os alimentos preparados devem ser mantidos em condições adequadas de tempo e de temperatura  e, para sua conservação sob refrigeração ou congelamento, devem ser previamente submetidos ao processo adequado de resfriamento , minimizando o risco de contaminação cruzada e a multiplicação microbiana."
    );
  } else if (coccao === "nao-se-aplicaCoccao") {
  }
  //concatenacao preparado
  let simPreparado = [];
  let naoPreparado = [];

  const preparado = document.getElementById("preparado").value;

  if (preparado === "simPreparado") {
    simPreparado.push(
      " e armazenado sob refrigeração ou congelamento está identificado com as informações de designação, data de preparo e prazo de validade." +
        "\n\n"
    );
  } else if (preparado === "naoPreparado") {
    naoPreparado.push(
      " e armazenado sob refrigeração ou congelamento deve estar identificado com as informações de designação, data de preparo e prazo de validade." +
        "\n\n"
    );
  }

  const temperaturas = document.getElementById("temperaturas").value;

  if (temperaturas === "simPreparado") {
    simPreparado.push(
      "As temperaturas de armazenamento são regularmente monitoradas e registradas mantendo o controle e a garantia da qualidade dos alimentos"
    );
  } else if (temperaturas === "naoPreparado") {
    naoPreparado.push(
      "As temperaturas de armazenamento devem ser regularmente monitoradas e registradas mantendo o controle e a garantia da qualidade dos alimentos"
    )
  }

  if (simPreparado.length > 0) {
    relatorio +=
      "O alimento preparado" + simPreparado.join("") + "." + "\n\n";
  }

  if (naoPreparado.length > 0) {
    pontosOrientados.push(
      "O alimento preparado" + naoPreparado.join("")
     + ".");
  }

  // fim concatenacao preparado

  // concatenação distribuição
  let simExposicao = [];
  let naoExposicao = [];

  const exposicao = document.getElementById("exposicao").value;

  if (exposicao === "simExposicao") {
    simExposicao.push(
      "do alimento preparado e de consumação, incluindo o refeitório, são mantidas organizadas e em adequadas condições higiênico-sanitárias." +
        "\n\n"
    );
  } else if (exposicao === "naoExposicao") {
    naoExposicao.push(
      "do alimento preparado e de consumação, incluindo o refeitório, devem ser mantidas organizadas e em adequadas condições higiênico-sanitárias." +
        "\n\n"
    );
  }

  const equipamentos = document.getElementById("equipamentos").value;

  if (equipamentos === "simExposicao") {
    relatorio += "Distribuição de Alimentos Preparados" + "\n\n";

    simExposicao.push(
      "Os equipamentos necessários à exposição ou distribuição estão sob temperatura regularmente controladas, aferida durante o tempo de distribuição, a água do balcão térmico trocada diariamente e são devidamente dimensionados, estando em bom estado de higiene, conservação e funcionamento." +
        "\n\n"
    );
  } else if (equipamentos === "naoExposicao") {
    relatorio += "Distribuição de Alimentos Preparados" + "\n\n";

    naoExposicao.push(
      "Os equipamentos necessários à exposição ou distribuição devem estar sob temperatura regularmente controladas, aferida durante o tempo de distribuição, a água do balcão térmico trocada diariamente e devem ser devidamente dimensionados, estando em bom estado de higiene, conservação e funcionamento." +
        "\n\n"
    );
  }

  const protecao = document.getElementById("protecao").value;

  if (protecao === "simExposicao") {
    simExposicao.push(
      "O equipamento de exposição do alimento preparado na área de consumação dispõe de barreiras de proteção que previnem a contaminação do mesmo em decorrência da proximidade ou da ação do consumidor e de outras fontes tais como poeiras, insetos e outras pragas urbanas, e contra contaminantes oriundos dos consumidores, tais como gotículas de saliva e fios de cabelo, e também, distantes de saneantes, produtos de higiene e demais produtos tóxicos." +
        "\n\n"
    );
  } else if (protecao === "naoExposicao") {
    naoExposicao.push(
      "O equipamento de exposição do alimento preparado na área de consumação deve dispor de barreiras de proteção que previnam a contaminação do mesmo em decorrência da proximidade ou da ação do consumidor e de outras fontes tais como poeiras, insetos e outras pragas urbanas, e contra contaminantes oriundos dos consumidores, tais como gotículas de saliva e fios de cabelo, e também, distantes de saneantes, produtos de higiene e demais produtos tóxicos." +
        "\n\n"
    );
  }

  if (simExposicao.length > 0) {
    relatorio += "As áreas de exposição   " + simExposicao.join("  ");
  }

  if (naoExposicao.length > 0) {
    pontosOrientados.push(
      "As áreas de exposição   " + naoExposicao.join(" , ")
    );
  }

  const talheres = document.getElementById("talheres").value;

  if (talheres === "simTalheres") {
    relatorio +=
      "Os utensílios utilizados na consumação do alimento, tais como pratos, copos, talheres, são devidamente higienizados, sendo armazenados em local protegido." + "\n\n";
  } else if (talheres === "naoTalheres") {
    pontosOrientados.push(
      "Os utensílios utilizados na consumação do alimento, tais como pratos, copos, talheres, devem ser devidamente higienizados, sendo armazenados em local protegido."
    );
  } else if (coccao === "nao-se-aplicaTalheres") {
  }

  const recebimento = document.getElementById("recebimento").value;

  if (recebimento === "simRecebimento") {
    relatorio +=
      "A área do serviço de alimentação onde se realiza a atividade de recebimento de dinheiro, cartões e outros meios utilizados para o pagamento de despesas é reservada e os funcionários responsáveis por essa atividade não manipulam alimentos." + "\n\n";
  } else if (recebimento === "naoRecebimento") {
    pontosOrientados.push(
      "Os utensílios utilizados na consumação do alimento, tais como pratos, copos, talheres, devem ser devidamente higienizados, sendo armazenados em local protegido."
    );
  } else if (recebimento === "nao-se-aplicaRecebimento") {
  }

  const amostras = document.getElementById("amostras").value;
  relatorio +=
    "Guarda de Amostras em Cozinhas Industriais e Serviços de Alimentação " + "\n\n";
  if (amostras === "simAmostras") {
    relatorio +=
      "Para auxiliar a esclarecer a ocorrência de doença transmitida por alimento são  guardadas amostras de pratos prontos elaborados, que oferecem refeições prontas para alimentação coletiva, tais como cozinhas industriais de empresas, restaurantes comerciais por quilo, bufê, cozinhas e restaurantes de escolas, creches, asilos, presídios e hospitais. Os alimentos são colhidos na segunda hora do tempo de distribuição, utilizando-se os mesmos utensílios empregados na distribuição, e de acordo os métodos de colheita preconizados em legislação, ficando armazenados sob refrigeração alimentos distribuídos frios e líquidos à no máximo 4 graus Celsius e alimentos distribuídos quentes sob congelamento a 18 graus negativos por 72 horas." + "\n\n";
  } else if (amostras === "naoAmostras") {
    pontosOrientados.push(
      "Para auxiliar a esclarecer a ocorrência de doença transmitida por alimento devem ser guardadas amostras de pratos prontos elaborados, que oferecem refeições prontas para alimentação coletiva, tais como cozinhas industriais de empresas, restaurantes comerciais por quilo, bufê, cozinhas e restaurantes de escolas, creches, asilos, presídios e hospitais. Os alimentos devem ser colhidos na segunda hora do tempo de distribuição, utilizando-se os mesmos utensílios empregados na distribuição, e de acordo os métodos de colheita preconizados em legislação, ficando armazenados sob refrigeração alimentos distribuídos frios e líquidos à no máximo 4 graus Celsius e alimentos distribuídos quentes sob congelamento a 18 graus negativos por 72 horas."
    );
  } else if (amostras === "nao-se-aplicaAmostras") {
  }

  const preparados = document.getElementById("preparados").value;

  relatorio += "TRANSPORTE DE ALIMENTOS" + "\n\n";
  relatorio += "Armazenamento de Transporte do alimento preparado" + "\n\n";

  if (preparados === "simPreparados") {
    relatorio +=
      "Os alimentos preparados mantidos na área de armazenamento ou aguardando o transporte estão identificados com a designação do produto, data de preparo, prazo de validade e estão protegidos contra contaminantes." + "\n\n";
  } else if (preparados === "naoPreparados") {
    pontosOrientados.push(
      "Os alimentos preparados mantidos na área de armazenamento ou aguardando o transporte devem estar identificados com a designação do produto, data de preparo e o prazo de validade e protegidos contra contaminantes."
    );
  } else if (preparados === "nao-se-aplicaPreparados") {
  }

  const preparados2 = document.getElementById("preparados2").value;

  if (preparados2 === "simPreparados2") {
    relatorio +=
      "Durante o transporte de alimentos preparados ou industrializados crus, ou semiprocessados, ou prontos para o consumo, quando apresentados em volumes a serem fracionados, os produtos apresentam  rótulo com as informações: nome do produto, nome da empresa produtora com seu endereço completo e CNPJ, prazo de validade e instruções sobre sua conservação." + "\n\n";
  } else if (preparados2 === "naoPreparados2") {
    pontosOrientados.push(
      "Durante o transporte de alimentos preparados ou industrializados crus, ou semiprocessados, ou prontos para o consumo, quando apresentados em volumes a serem fracionados, os produtos devem apresentar  rótulo com as informações: nome do produto, nome da empresa produtora com seu endereço completo e CNPJ, prazo de validade e instruções sobre sua conservação."
    );
  } else if (preparados2 === "nao-se-aplicaPreparados2") {
  }

  const patogenicos = document.getElementById("patogenicos").value;

  if (patogenicos === "simPatogenicos") {
    relatorio +=
      "O armazenamento e o transporte do alimento preparado, da distribuição até a entrega ao consumo, ocorre em condições de tempo e temperatura que não comprometem sua qualidade higiênico-sanitária e impedem a contaminação e o desenvolvimento de microrganismos patogênicos ao homem." + "\n\n";
  } else if (patogenicos === "naoPatogenicos") {
    pontosOrientados.push(
      "O armazenamento e o transporte do alimento preparado, da distribuição até a entrega ao consumo, deve ocorrer em condições de tempo e temperatura que não comprometam sua qualidade higiênico-sanitária e que impeçam a contaminação e o desenvolvimento de microrganismos patogênicos ao homem."
    );
  } else if (patogenicos === "nao-se-aplicaPatogenicos") {
  }

  const perecivel = document.getElementById("perecivel").value;

  if (perecivel === "simPerecivel") {
    relatorio +=
      "Alimentos perecíveis , que devem ser conservados sob-refrigeração ou congelamento, são transportados em compartimentos de carga fechados com a temperatura controlada por um termômetro fixo, calibrado e de fácil leitura. Ao ser carregado, o compartimento de carga está pré-condicionado com a temperatura do produto alimentício que exige a menor temperatura de conservação." + "\n\n";
  } else if (perecivel === "naoPerecivel") {
    pontosOrientados.push(
      "Alimentos perecíveis , que devem ser conservados sob-refrigeração ou congelamento, devem ser transportados em compartimentos de carga fechados com a temperatura controlada por um termômetro fixo, calibrado e de fácil leitura. Ao ser carregado, o compartimento de carga deve estar pré-condicionado com a temperatura do produto alimentício que exige a menor temperatura de conservação."
    );
  } else if (perecivel === "nao-se-aplicaPerecivel") {
  }

  const cabine = document.getElementById("cabine").value;

  if (cabine === "simCabine") {
    relatorio +=
      "Ingredientes e matérias-primas alimentícias, embalagens para alimentos, alimentos preparados ou industrializados, prontos ou não para o consumo, não são transportados em contato direto com o piso do compartimento de carga, quando suas naturezas ou suas embalagens assim exigirem. Para evitar danos ou contaminação, eles estão separados e protegidos sobre prateleiras, estrados ou paletes e estes, assim como todos os materiais usados para separar e proteger a carga, não constitui fonte de contaminação aos produtos transportados, e são higienizados da mesma forma que o compartimento de carga." + "\n\n";
  } else if (cabine === "naoCabine") {
    pontosOrientados.push(
      "Ingredientes e matérias-primas alimentícias, embalagens para alimentos, alimentos preparados ou industrializados, prontos ou não para o consumo, não devem ser transportados em contato direto com o piso do compartimento de carga, quando suas naturezas ou suas embalagens assim exigirem. Para evitar danos ou contaminação, eles devem estar separados e protegidos sobre prateleiras, estrados ou paletes e estes, assim como todos os materiais usados para separar e proteger a carga, não devem constituir fonte de contaminação aos produtos transportados, e devem ser higienizados da mesma forma que o compartimento de carga."
    );
  } else if (cabine === "nao-se-aplicaCabine") {
  }

  const transporte = document.getElementById("transporte").value;

  if (transporte === "simTransporte") {
    relatorio +=
      "Os meios de transporte do alimento preparado são higienizados, sendo adotadas medidas a fim de garantir a ausência de vetores e pragas urbanas. Os veículos são dotados de cobertura para proteção da carga, não transportando outras cargas que comprometam a qualidade higiênico-sanitária do alimento preparado." + "\n\n";
  } else if (transporte === "naoTransporte") {
    pontosOrientados.push(
      "Os meios de transporte do alimento preparado são higienizados, sendo adotadas medidas a fim de garantir a ausência de vetores e pragas urbanas. Os veículos são dotados de cobertura para proteção da carga, não transportando outras cargas que comprometam a qualidade higiênico-sanitária do alimento preparado."
    );
  } else if (transporte === "nao-se-aplicatransporte") {
  }

  const veiculos = document.getElementById("veiculos").value;

  if (veiculos === "simVeiculos") {
    relatorio +=
      "Os veículos transportadores de ingredientes e matérias-primas alimentícias, embalagens para alimentos, alimentos preparados ou industrializados, prontos ou não para o consumo, possuem a cabine do condutor isolada de um compartimento de carga fechado. Se apresentam em bom estado de conservação, livres de produtos, substâncias, animais, pessoas e objetos estranhos à atividade de transporte de alimentos, higienizados e com a temperatura do compartimento de carga em conformidade com as cargas transportadas." + "\n\n";
  } else if (veiculos === "naoVeiculos") {
    pontosOrientados.push(
      "Os veículos transportadores de ingredientes e matérias-primas alimentícias, embalagens para alimentos, alimentos preparados ou industrializados, prontos ou não para o consumo, devem possuir a cabine do condutor isolada de um compartimento de carga fechado e se apresentar em bom estado de conservação, livres de produtos, substâncias, animais, pessoas e objetos estranhos à atividade de transporte de alimentos, higienizados e com a temperatura do compartimento de carga em conformidade com as cargas transportadas."
    );
  } else if (veiculos === "nao-se-aplicatransporte") {
  }
  const dadosVeiculos = document.getElementById("dadosVeiculos").value + "\n";

  relatorio += "Dados dos Veículos: " + dadosVeiculos + "\n\n";
  const relacaoVeiculos = document.getElementById("relacaoVeiculos").value;

  if (relacaoVeiculos === "simRelacaoVeiculos") {
    relatorio +=
      "O serviço de alimentação ou estabelecimento,  apresentou a relação individualizada de cada veículo transportador e suas características técnicas como tipo de compartimento de carga que é de material liso, impermeável, atóxico e resistente aos procedimentos de higienização e o tipo de controle térmico existente no compartimento." + "\n\n";
  } else if (relacaoVeiculos === "naoRelacaoVeiculos") {
    pontosOrientados.push(
      "O serviço de alimentação ou estabelecimento,  deve apresentar a relação individualizada de cada veículo transportador e suas características técnicas como tipo de compartimento de carga que deve ser de material liso, impermeável, atóxico e resistente aos procedimentos de higienização e o tipo de controle térmico existente no compartimento."
    );
  } else if (relacaoVeiculos === "nao-se-aplicaRelacaoVeiculos") {
  }

  relatorio +=
    "HIGIENIZAÇÃO DAS INSTALAÇÕES E DO AMBIENTE, EQUIPAMENTOS, MÓVES E UTENSPILIOS" + "\n\n";
  const higienizacaoInstalacoes = document.getElementById(
    "higienizacaoInstalacoes"
  ).value;

  if (higienizacaoInstalacoes === "simHigienizacaoInstalacoes") {
    relatorio +=
      "As instalações, os equipamentos, os móveis e os utensílios são mantidos em condições higiênico-sanitárias apropriadas e bom estado de conservação. " +
      "\n\n" +
      "A higienização dos equipamentos e utensílios ocorre em área própria."+"\n\n"+
      "As operações de higienização são realizadas por funcionários comprovadamente capacitados e com frequência adequada, higienizada quantas vezes forem necessárias e imediatamente após o término do trabalho de modo a garantir a manutenção dessas condições e minimizando o risco de contaminação do alimento." + "\n\n";
  } else if (higienizacaoInstalacoes === "naoHigienizacaoInstalacoes") {
    pontosOrientados.push(
      "As instalações, os equipamentos, os móveis e os utensílios devem ser mantidos em condições higiênico-sanitárias apropriadas e bom estado de conservação." +
        "\n\n" +
        "A higienização dos equipamentos e utensílios deve ocorrer em área própria." +"\n\n"+
        "As operações de higienização devem ser realizadas por funcionários comprovadamente capacitados e com frequência adequada, higienizada quantas vezes forem necessárias e imediatamente após o término do trabalho de modo a garantir a manutenção dessas condições e minimizando o risco de contaminação do alimento."
    );
  } else if (
    higienizacaoInstalacoes === "nao-se-aplicaHigienizacaoInstalacoes"
  ) {
  }

  const caixasGordura = document.getElementById("caixasGordura").value;

  if (caixasGordura === "simCaixasGordura") {
    relatorio += "As caixas de gordura são limpas periodicamente." + "\n\n";
  } else if (caixasGordura === "naoCaixasGordura") {
    pontosOrientados.push(
      "As caixas de gordura devem ser limpas periodicamente."
    );
  } else if (caixasGordura === "nao-se-aplicaCaixasGordura") {
  }

  const saneantes = document.getElementById("saneantes").value;

  if (saneantes === "simSaneantes") {
    relatorio +=
      "Os produtos saneantes utilizados nos procedimentos de limpeza e desinfecção estão identificados e armazenados em local específico, reservado para esta finalidade e fora das áreas de preparo e armazenamento de alimentos e possuem registro na ANVISA. Possuem todos os dizeres de rotulagem obrigatórios para produtos saneantes, estabelecidos pela legislação federal. Os produtos usados não deixam resíduos ou odores e são tomadas precauções para impedir a contaminação dos alimentos causada por produtos saneantes, pela suspensão de partículas e pela formação de aerossóis. Substâncias odorizantes e ou desodorantes, em quaisquer das suas formas, não são utilizadas nas áreas de preparação e armazenamento dos alimentos." + "\n\n";
  } else if (saneantes === "naoSaneantes") {
    pontosOrientados.push(
      "Os produtos saneantes utilizados nos procedimentos de limpeza e desinfecção devem estar devidamente identificados e armazenados em local específico, reservado para esta finalidade e fora das áreas de preparo e armazenamento de alimentos. Devem possuir registro na ANVISA e todos os dizeres de rotulagem obrigatórios para produtos saneantes, estabelecidos pela legislação federal. Os produtos usados não devem deixar resíduos ou odores e devem ser tomadas precauções para impedir a contaminação dos alimentos causada por produtos saneantes, pela suspensão de partículas e pela formação de aerossóis. Substâncias odorizantes e ou desodorantes, em quaisquer das suas formas, não devem ser utilizadas nas áreas de preparação e armazenamento dos alimentos."
    );
  } else if (saneantes === "nao-se-aplicaSaneantes") {
  }

  const higienizacao = document.getElementById("higienizacao").value;

  if (higienizacao === "simHigienizacao") {
    relatorio +=
      "Os utensílios e equipamentos utilizados na higienização são próprios para a atividade e estão conservados, limpos e disponíveis em número suficiente. São guardados em local reservado para essa finalidade sendo distintos daqueles usados para higienização das partes dos equipamentos e utensílios que entram em contato com o alimento. " + "\n\n";
  } else if (higienizacao === "naoHigienizacao") {
    pontosOrientados.push(
      "Os utensílios e equipamentos utilizados na higienização devem ser próprios para a atividade, estar conservados, limpos e disponíveis em número suficiente e guardados em local reservado para essa finalidade sendo distintos daqueles usados para higienização das partes dos equipamentos e utensílios que entram em contato com o alimento."
    );
  } else if (higienizacao === "nao-se-aplicaHigienizacao") {
  }

  const higienizadores = document.getElementById("higienizadores").value;

  if (higienizadores === "simHigienizadores") {
    relatorio +=
      "Os funcionários responsáveis pela atividade de higienização das instalações sanitárias utilizam uniformes apropriados e diferenciados daqueles utilizados na manipulação de alimentos. " + "\n\n";
  } else if (higienizadores === "naoHigienizadores") {
    pontosOrientados.push(
      "Os funcionários responsáveis pela atividade de higienização das instalações sanitárias devem utilizar uniformes apropriados e diferenciados daqueles utilizados na manipulação de alimentos."
    );
  } else if (higienizacao === "nao-se-aplicaHigienizacao") {
  }

  const procedimentos = document.getElementById("procedimentos").value;

  if (procedimentos === "simProcedimentos") {
    relatorio +=
      "Os procedimentos e a periodicidade da higienização estão estabelecidos em Procedimentos Operacionais Padronizados, descrevendo o método de higienização e/ou desinfecção, os produtos registrados na ANVISA, a frequência de realização, os ingredientes ativos e a concentração das soluções, as temperaturas e o tempo de contato. " + "\n\n";
  } else if (procedimentos === "naoProcedimentos") {
    pontosOrientados.push(
      "Os procedimentos e a periodicidade da higienização devem estar estabelecidos em Procedimentos Operacionais Padronizados, descrevendo o método de higienização e/ou desinfecção, os produtos registrados na ANVISA, a frequência de realização, os ingredientes ativos e a concentração das soluções, as temperaturas e o tempo de contato."
    );
  } else if (procedimentos === "nao-se-aplicaProcedimentos") {
  }

  relatorio += "SUPORTE OPERACIONAL" + "\n\n";

  relatorio += "Abastecimento de água" + "\n\n";

  const abastecimento = document.getElementById("abastecimento").value;

  if (abastecimento === "abastecimentoPublico") {
    relatorio +=
      "A água utilizada para o consumo direto ou no preparo dos alimentos é potável e proveniente de abastecimento público. " + "\n\n";
  } else if (abastecimento === "poçoMinasOutrasFontesComOutorga") {
    relatorio +=
      "A água utilizada para o consumo direto ou no preparo dos alimentos é potável e proveniente de soluções alternativas, tais como água de poço, mina e outras fontes. Possui licença de outorga de uso concedida pelo órgão competente. A água é tratada e a qualidade controlada por análise laboratorial na periodicidade determinada (realização de potabilidade semestralmente) conforme legislação específica vigente. As empresas operadoras do sistema alternativo (a concessionária da água e a transportadora) possuem cadastro junto ao órgão de vigilância sanitária competente. Os documentos de concessão da exploração do poço e os laudos laboratoriais estão à disposição da autoridade sanitária, sempre que solicitado." + "\n\n";
  } else if (abastecimento === "poçoMinasOutrasFontesSemOutorga") {
    pontosOrientados.push(
      "A água utilizada para o consumo direto ou no preparo dos alimentos é  proveniente de soluções alternativas, tais como água de poço, mina e outras fontes. Deve ser potável e possuir licença de outorga de uso concedida pelo órgão competente. A água deve ser tratada e a qualidade controlada por análise laboratorial na periodicidade determinada (realização de potabilidade semestralmente) conforme legislação específica vigente. As empresas operadoras do sistema alternativo (a concessionária da água e a transportadora) devem possuir cadastro junto ao órgão de vigilância sanitária competente. Os documentos de concessão da exploração do poço e os laudos laboratoriais devem estar à disposição da autoridade sanitária, sempre que solicitado."
    );
  } else if (abastecimento === "aguaTransportadaComLaudo") {
    relatorio +=
      "A água potável transportada em caminhão pipa atende ao disposto na legislação vigente. A empresa fornecedora da água apresentou os laudos de análise deste produto, tanto para o estabelecimento comprador, quanto para a autoridade sanitária.  " + "\n\n";
  } else if (abastecimento === "aguaTransportadaSemLaudo") {
    pontosOrientados.push(
      "A água potável transportada em caminhão pipa deve  atender ao disposto na legislação vigente. A empresa fornecedora da água deve apresentar os laudos de análise deste produto, tanto para o estabelecimento comprador, quanto para a autoridade sanitária.  "
    );
  } else if (abastecimento === "nao-se-aplicaProcedimentos") {
  }

  const reservatorio = document.getElementById("reservatorio").value;

  if (reservatorio === "simReservatorioHigienizacaoValida") {
    relatorio +=
      "Conta com reservatório de água potável tampado e de fácil higienização, cuja superfície interna é revestida de materiais que não comprometem a qualidade da água, conforme legislação específica devendo ser lisa, resistente, impermeável, livre de rachaduras, vazamentos, infiltrações, descascamentos dentre outros defeitos e em adequado estado de higiene e conservação. A higienização do reservatório é executada conforme métodos recomendados por órgãos oficiais, e realizada a cada 6 meses ou na ocorrência de acidentes que possam contaminar a água, tais como queda de animais, sujeira, enchentes, entre outros." + "\n\n";
  } else if (reservatorio === "simReservatorioHigienizacaoNaoValida") {
    relatorio +=
      "Conta com reservatório de água potável tampado e de fácil higienização, cuja superfície interna é revestida de materiais que não comprometem a qualidade da água, conforme legislação específica devendo ser lisa, resistente, impermeável, livre de rachaduras, vazamentos, infiltrações, descascamentos dentre outros defeitos e em adequado estado de higiene e conservação." +

    pontosOrientados.push(
      "A higienização do reservatório deve ser executada conforme métodos recomendados por órgãos oficiais, e realizada a cada 6 meses ou na ocorrência de acidentes que possam contaminar a água, tais como queda de animais, sujeira, enchentes, entre outros."
    );
  } else if (reservatorio === "naoReservatorio") {
    pontosOrientados.push(
      "Deve contar com reservatório de água potável tampado e de fácil higienização, cuja superfície interna deve ser revestida de materiais que não comprometem a qualidade da água, conforme legislação específica devendo ser lisa, resistente, impermeável, livre de rachaduras, vazamentos, infiltrações, descascamentos dentre outros defeitos e em adequado estado de higiene e conservação. A higienização do reservatório deve ser executada conforme métodos recomendados por órgãos oficiais, e realizada a cada 6 meses ou na ocorrência de acidentes que possam contaminar a água, tais como queda de animais, sujeira, enchentes, entre outros."
    );
  } else if (reservatorio === "nao-se-aplicaReservatorio") {
  }

  const gelo = document.getElementById("gelo").value;

  if (gelo === "simGelo") {
    relatorio +=
      "O gelo para utilização em alimentos é fabricado com água potável, de acordo com o padrão de identidade e qualidade vigente, está protegido contra contaminação e é manipulado em condições higiênico-sanitárias adequadas." + "\n\n";
  } else if (gelo === "naoGelo") {
    pontosOrientados.push(
      "O gelo para utilização em alimentos deve ser fabricado com água potável, de acordo com o padrão de identidade e qualidade vigente, deve estar protegido contra contaminação e manipulado em condições higiênico-sanitárias adequadas."
    );
  } else if (gelo === "nao-se-aplicaGelo") {
  }

  const vapor = document.getElementById("vapor").value;

  if (vapor === "simVapor") {
    relatorio +=
      "O vapor utilizado em contato direto com alimentos, ou aplicado sobre superfícies que entram em contato com alimentos, é produzido com água potável e não representa riscos de contaminação." + "\n\n";
  } else if (vapor === "naoVapor") {
    pontosOrientados.push(
      "O vapor utilizado em contato direto com alimentos, ou aplicado sobre superfícies que entram em contato com alimentos, deve ser produzido com água potável e não representar riscos de contaminação."
    );
  } else if (vapor === "nao-se-aplicaVapor") {
  }
  relatorio += "Esgotamento Sanitário" + "\n\n";

  const esgotamento = document.getElementById("esgotamento").value;

  if (esgotamento === "esgotamentoRedePublica") {
    relatorio +=
      "O sistema de esgoto está ligado à rede pública de coleta." + "\n\n";
  } else if (esgotamento === "esgotamentoAlternativoTratado") {
    relatorio +=
      "O sistema de esgoto utilizado é um sistema alternativo sendo que o esgoto é tratado adequadamente e seu destino conta com aprovação pela autoridade ambiental competente." + "\n\n";
  } else if (esgotamento === "esgotamentoAlternativoNaoTratado") {
    ("O sistema de esgoto utilizado é um sistema alternativo.");
    pontosOrientados.push(
      "O esgoto deve ser tratado adequadamente e seu destino contar com aprovação pela autoridade ambiental competente."
    );
  } else if (esgotamento === "nao-se-aplicaEsgotamento") {
  }

  const despejos = document.getElementById("despejos").value;

  if (despejos === "simDespejos") {
    relatorio +=
      "Os despejos das pias da área de produção passam por uma caixa de gordura instalada fora da área de manipulação e armazenamento de alimentos." +
      "\n\n" +
      "As caixas de gordura e de esgoto possuem dimensão compatível ao volume de resíduos, e apresentam adequado estado de conservação e funcionamento." + "\n\n";
  } else if (despejos === "naoDespejos") {
    pontosOrientados.push(
      "Os despejos das pias da área de produção devem passar por uma caixa de gordura instalada fora da área de manipulação e armazenamento de alimentos." +
        "\n\n" +
        "As caixas de gordura e de esgoto devem possuir dimensão compatível ao volume de resíduos e apresentar adequado estado de conservação e funcionamento."
    );
  } else if (despejos === "nao-se-aplicaDespejos") {
  }

  relatorio += "Materiais recicláveis e resíduos sólidos" + "\n\n";

  var materiaisReciclaveis = document.getElementById("materiaisReciclaveis")
    .value;

  if (materiaisReciclaveis === "simMateriaisreciclaveis") {
    relatorio +=
      "Materiais recicláveis e resíduos sólidos, considerados lixo, são separados e removidos, quantas vezes necessárias, para um local exclusivo, fechado e isolado da área de preparação e armazenamento de alimentos, em adequadas condições de higiene, em recipientes identificados e íntegros, revestido de material de fácil limpeza e protegido contra intempéries, animais, vetores e pragas urbanas." + "\n\n";
  } else if (materiaisReciclaveis === "naoMateriaisreciclaveis") {
    pontosOrientados.push(
      "Materiais recicláveis e resíduos sólidos, considerados lixo, devem ser separados e removidos, quantas vezes necessárias, para um local exclusivo, fechado e isolado da área de preparação e armazenamento de alimentos, em adequadas condições de higiene, em recipientes identificados e íntegros, revestido de material de fácil limpeza e protegido contra intempéries, animais, vetores e pragas urbanas."
    );
  } else if (materiaisReciclaveis === "nao-se-aplicaMateriaisReciclaveis") {
  }

  const lixoProducao = document.getElementById("lixoProducao").value;

  if (lixoProducao === "simLixoProducao") {
    relatorio +=
      "Nas áreas de produção de alimentos, o lixo é depositado em recipientes com tampas acionadas por pedal, sem contato manual." + "\n\n";
  } else if (lixoProducao === "naoLixoProducao") {
    pontosOrientados.push(
      "Nas áreas de produção de alimentos, o lixo deve ser depositado em recipientes com tampas acionadas por pedal, sem contato manual.  "
    );
  } else if (lixoProducao === "nao-se-aplicaLixoProducao") {
  }

  const lixoProducaoSaida = document.getElementById("lixoProducaoSaida").value;

  if (lixoProducaoSaida === "simLixoProducaoCozinha") {
    relatorio +=
      "O lixo não sai da cozinha pelo mesmo local onde entram as matérias primas." + "\n\n";
  }
  if (lixoProducaoSaida === "igualLixoProducaoCozinha") {
    relatorio +=
      "O lixo sai da cozinha pelo mesmo local onde entram as matérias primas, porém em horário distinto ao recebimento das mercadorias." + "\n\n";
  } else if (lixoProducaoSaida === "naoLixoProducaoCozinha") {
    pontosOrientados.push(
      "O lixo deve sair da cozinha por local diferente de onde entram as mercadorias ou caso não haja esta possibilidade em horário distinto ao do recebimento. "
    );
  } else if (lixoProducaoSaida === "nao-se-aplicaLixoProducaoCozinha") {
  }

  const abastecimentoGas = document.getElementById("abastecimentoGas").value;

  if (abastecimentoGas === "simAbastecimentoGasBotijao") {
    relatorio +=
      "A área para armazenamento de botijões de gás liquefeito de petróleo está instalada em local ventilado, protegido da passagem ou entrada de pessoas estranhas e atender ao disposto em legislação específica." + "\n\n";
  } else if (abastecimentoGas === "naoAbastecimentoGasBotijao") {
    pontosOrientados.push(
      "A área para armazenamento de botijões de gás liquefeito de petróleo deve estar instalada em local ventilado, protegido da passagem ou entrada de pessoas estranhas e atender ao disposto em legislação específica."
    );
  } else if (abastecimentoGas === "simAbastecimentoGasEncanado") {
    relatorio +=
      "O estabelecimento possui abastecimento de gás encanado por empresa especializada." + "\n\n";
  } else if (abastecimentoGas === "nao-se-aplicaAbastecimentoGas") {
  }

  relatorio += "Controle integrado de vetores e pragas urbanas" + "\n\n";

  const controleIntegrado = document.getElementById("controleIntegrado").value;

  if (controleIntegrado === "simControleIntegrado") {
    relatorio +=
      "Estão implantados procedimentos de Boas Práticas de modo a prevenir ou minimizar a presença de vetores e pragas urbanas, tais como insetos, roedores, aves e outros." + "\n\n";
  } else if (controleIntegrado === "naoControleIntegrado") {
    pontosOrientados.push(
      "Devem estar implantados procedimentos de Boas Práticas de modo a prevenir ou minimizar a presença de vetores e pragas urbanas, tais como insetos, roedores, aves e outros."
    );
  } else if (abastecimentoGas === "nao-se-aplicaAbastecimentoGas") {
  }

  const controleProdutos = document.getElementById("controleProdutos").value;

  if (controleProdutos === "simControleProdutos") {
    relatorio +=
      "A aplicação de produtos desinfestantes é realizada quando as medidas de prevenção adotadas não são eficazes. A aplicação é efetuada após estabelecimento de procedimentos pré e pós-tratamento de modo a evitar a contaminação dos alimentos, equipamentos e utensílios, e a garantir a segurança dos operadores e do meio ambiente. É executada por empresa prestadora de serviço de controle de vetores e pragas urbanas, licenciada no órgão de vigilância sanitária competente e os produtos utilizados devem estar regularizados na ANVISA." + "\n\n";
  } else if (controleProdutos === "naoControleProdutos") {
    pontosOrientados.push(
      "A aplicação de produtos desinfestantes deve ser realizada quando as medidas de prevenção adotadas não são eficazes. A aplicação deve ser efetuada após estabelecimento de procedimentos pré e pós-tratamento de modo a evitar a contaminação dos alimentos, equipamentos e utensílios, e a garantir a segurança dos operadores e do meio ambiente. Deve ser executada por empresa prestadora de serviço de controle de vetores e pragas urbanas, licenciada no órgão de vigilância sanitária competente e os produtos utilizados devem estar regularizados na ANVISA."
    );
  } else if (controleProdutos === "nao-se-aplicaControleProdutos") {
  }

  relatorio += "QUALIDADE SANITÁRIA DAS EDIFICAÇÕES E DAS INSTALAÇÕES" + "\n\n";

  relatorio += "Localização" + "\n\n";

  const areaInterna = document.getElementById("areaInterna").value;

  if (areaInterna === "simAreaInterna") {
    relatorio +=
      "A área interna está livre de objetos em desuso ou estranhos ao ambiente e não há a presença de animais domésticos." + "\n\n";
  } else if (areaInterna === "naoAreaInterna") {
    pontosOrientados.push(
      "A área interna deve estar livre de objetos em desuso ou estranhos ao ambiente e não há a presença de animais domésticos."
    );
  } else if (areaInterna === "nao-se-aplicaAreaInterna") {
  }

  const areaExterna = document.getElementById("areaExterna").value;

  if (areaExterna === "simAreaExterna") {
    relatorio +=
      "A área externa está livre de focos de insalubridade, tais como lixo, objetos em desuso, animais, poeira, água estagnada, e de vetores e pragas urbanas." + "\n\n";
  } else if (areaExterna === "naoAreaExterna") {
    pontosOrientados.push(
      "A área externa deve estar livre de focos de insalubridade, tais como lixo, objetos em desuso, animais, poeira, água estagnada, e de vetores e pragas urbanas."
    );
  } else if (areaExterna === "nao-se-aplicaAreaExterna") {
  }

  const acessoControlado = document.getElementById("acessoControlado").value;

  if (acessoControlado === "simAcessoControlado") {
    relatorio +=
      "O acesso ao estabelecimento é controlado, direto e independente, não comum à habitação e outros usos." + "\n\n";
  } else if (acessoControlado === "naoAcessoControlado") {
    pontosOrientados.push(
      "O acesso ao estabelecimento deve ser controlado, direto e independente, não comum à habitação e outros usos."
    );
  } else if (acessoControlado === "nao-se-aplicaAcessoControlado") {
  }

  relatorio += "Instalações" + "\n\n";

  const etapas = document.getElementById("etapas").value;

  if (etapas === "etapasMeiosFisicos") {
    relatorio +=
      "A edificação e as instalações foram projetadas de forma a possibilitar um fluxo ordenado e sem cruzamentos em todas as etapas da preparação de alimentos e a facilitar as operações de manutenção, limpeza e, quando for o caso, desinfecção. O dimensionamento da edificação e das instalações é compatível com todas as operações. Em todas as etapas do processo produtivo, as instalações são separadas por meios físicos, de forma a facilitar os procedimentos de higienização e manutenção, por meio de fluxos contínuos, sem cruzamento de etapas e linhas do processo produtivo." + "\n\n";
  } else if (etapas === "etapasMedidasEfetivas") {
    relatorio +=
      "A edificação e as instalações foram projetadas de forma a possibilitar um fluxo ordenado e sem cruzamentos em todas as etapas da preparação de alimentos e a facilitar as operações de manutenção, limpeza e, quando for o caso, desinfecção. O dimensionamento da edificação e das instalações é compatível com todas as operações. Em todas as etapas do processo produtivo, as instalações são separadas por medidas efetivas, de forma a facilitar os procedimentos de higienização e manutenção, por meio de fluxos contínuos, sem cruzamento de etapas e linhas do processo produtivo." + "\n\n";
  } else if (etapas === "etapasPrepreparo") {
    relatorio +=
      "A edificação e as instalações foram projetadas de forma a possibilitar um fluxo ordenado e sem cruzamentos em todas as etapas da preparação de alimentos e a facilitar as operações de manutenção, limpeza e, quando for o caso, desinfecção. O dimensionamento da edificação e das instalações é compatível com todas as operações.Não há áreas separadas para as várias atividades, porém existem locais específicos para o pré-preparo e para o preparo dos alimentos." + "\n\n";
  } else if (etapas === "etapasSemSeparacao") {
    relatorio +=
      "O dimensionamento da edificação e das instalações é compatível com todas as operações. A área física não permite esta separação, todas as operações de pré preparo são realizadas inicialmente, seguidas da higienização dos equipamentos, utensílios, recipientes, bancadas, superfícies, pias, piso e qualquer local contaminado. A operação do preparo final dos alimentos é realizada em horário diferente do pré-preparo num ambiente higienizado." + "\n\n";
  } else if (etapas === "etapasNao") {
    pontosOrientados.push(
      "O dimensionamento da edificação deve possibilitar um fluxo ordenado e sem cruzamento das etapas de modo a facilitar as operações de manutenção, limpeza e, quando for o caso, desinfecção e deve ser compatível com todas as operações.As etapas devem ser separadas por meios físicos ou medidas efetivas, ou local exclusivo para o pré-preparo e o preparo. Em caso da área física não permitir esta separação, todas as operações de pré preparo devem ser realizadas inicialmente, seguidas da higienização de equipamentos, utensílios, recipientes, bancadas, superfícies, pias, piso e qualquer local contaminado, sendo o preparo final realizado em horário diferente e devidamente higienizado."
    );
  } else if (etapas === "nao-se-aplicaEtapas") {
  }

  const retornoUtensilios = document.getElementById("retornoUtensilios").value;

  if (retornoUtensilios === "simRetornoUtensilios") {
    relatorio +=
      "O retorno de utensílios sujos não oferece risco de contaminação aos utensílios limpos." + "\n\n";
  } else if (retornoUtensilios === "naoRetornoUtensilios") {
    pontosOrientados.push(
      "O retorno de utensílios sujos não deve oferecer risco de contaminação aos utensílios limpos."
    );
  } else if (retornoUtensilios === "nao-se-aplicaRetornoUtensilios") {
  }

  const reformas = document.getElementById("reformas").value;

  if (reformas === "simReformas") {
    relatorio +=
      "Reformas são executadas fora do horário de manipulação dos alimentos." + "\n\n";
  } else if (reformas === "naoReformas") {
    pontosOrientados.push(
      "Reformas devem ser executadas fora do horário de manipulação dos alimentos."
    );
  } else if (reformas === "nao-se-aplicaReformas") {
  }

  var filtrosClimatizacao = document.getElementById("filtrosClimatizacao")
    .value;

  if (filtrosClimatizacao === "simFiltrosClimatizacao") {
    relatorio +=
      "Os equipamentos e os filtros para climatização estão conservados e, a limpeza dos componentes do sistema de climatização, a troca de filtros, a manutenção programada e periódica destes equipamentos são realizadas conforme legislação específica." + "\n\n";
  } else if (filtrosClimatizacao === "naoFiltrosClimatizacao") {
    pontosOrientados.push(
      "Os equipamentos e os filtros para climatização devem estar conservados e, a limpeza dos componentes do sistema de climatização, a troca de filtros, a manutenção programada e periódica destes equipamentos devem ser  realizadas conforme legislação específica."
    );
  } else if (filtrosClimatizacao === "nao-se-aplicaFiltrosClimatizacao ") {
  }

  const aguaCorrente = document.getElementById("aguaCorrente").value;

  if (aguaCorrente === "simAguaCorrente") {
    relatorio +=
      "As instalações estão abastecidas de água corrente, dispõe de conexões com rede de esgoto e os ralos presentes são escamoteáveis e as grelhas possuem dispositivo que permitem seu fechamento." + "\n\n";
  } else if (aguaCorrente === "naoAguaCorrente") {
    pontosOrientados.push(
      "As instalações devem estar abastecidas de água corrente, dispor de conexões com rede de esgoto e os ralos presentes devem ser escamoteáveis e as grelhas possuirem dispositivo que permitem seu fechamento."
    );
  } else if (aguaCorrente === "nao-se-aplicaAguaCorrente ") {
  }

  relatorio += "Equipamentos, utensílios e móveis" + "\n\n";

  const dimensionamentoEquipamentos = document.getElementById(
    "dimensionamentoEquipamentos"
  ).value;

  if (dimensionamentoEquipamentos === "simDimensionamentoEquipamentos") {
    relatorio +=
      "O dimensionamento dos equipamentos, utensílios e mobiliário tem relação direta com o volume de produção, os tipos de produtos ou o padrão de cardápio e o sistema de distribuição e venda." + "\n\n";
  } else if (dimensionamentoEquipamentos === "naoDimensionamentoEquipamentos") {
    pontosOrientados.push(
      "O dimensionamento dos equipamentos, utensílios e mobiliário deve ter relação direta com o volume de produção, os tipos de produtos ou o padrão de cardápio e o sistema de distribuição e venda."
    );
  } else if (
    dimensionamentoEquipamentos === "nao-se-aplicaDimencionamentoEquipamentos"
  ) {
  }

  const materiaisLimpeza = document.getElementById("materiaisLimpeza").value;

  if (materiaisLimpeza === "simMateriaisLimpeza") {
    relatorio +=
      "A higienização de material de limpeza, tais como baldes, vassouras, pano de chão, entre outros, ocorre em local exclusivo fora da área de preparo de alimentos." + "\n\n";
  } else if (materiaisLimpeza === "naoMateriaisLimpeza") {
    pontosOrientados.push(
      "A higienização de material de limpeza, tais como baldes, vassouras, pano de chão, entre outros, deve ocorrer em local exclusivo fora da área de preparo de alimentos."
    );
  } else if (materiaisLimpeza === "nao-se-aplicaMateriaisLimpeza") {
  }

  var equipamentoUtensilio = document.getElementById("equipamentoUtensilio")
    .value;

  if (equipamentoUtensilio === "simEquipamentoUtensilio") {
    relatorio +=
      "Os equipamentos, utensílios e móveis que entram em contato com alimentos são de fácil higienização e não transmitem substâncias tóxicas, odores ou sabores." + "\n\n";
  } else if (equipamentoUtensilio === "naoEquipamentoUtensilio") {
    pontosOrientados.push(
      "Os equipamentos, utensílios e móveis que entram em contato com alimentos devem ser de fácil higienização e não transmitem substâncias tóxicas, odores ou sabores."
    );
  } else if (equipamentoUtensilio === "nao-se-aplicaEquipamentoUtensilio") {
  }

  var equipamentoSemProtecao = document.getElementById("equipamentoSemProtecao")
    .value;

  if (equipamentoSemProtecao === "simEquipamentoSemProtecao") {
    relatorio +=
      "Os equipamentos estão adequados e não estão em funcionamento equipamentos sem a proteção das partes de maior risco de acidentes, tais como motor, prensa, peça cortante, sucção, correia e outros." + "\n\n";
  } else if (equipamentoSemProtecao === "naoEquipamentoSemProtecao") {
    pontosOrientados.push(
      "Os equipamentos devem estar adequados e não devem estar em funcionamento equipamentos sem a proteção das partes de maior risco de acidentes, tais como motor, prensa, peça cortante, sucção, correia e outros."
    );
  } else if (equipamentoSemProtecao === "nao-se-aplicaEquipamentoSemProtecao") {
  }

  relatorio += "Piso" + "\n\n";

  const piso = document.getElementById("piso").value;

  if (piso === "simPiso") {
    relatorio +=
      "O piso é constituído de material liso, antiderrapante, resistente, impermeável, lavável. Se apresentam íntegros, conservados, livres de rachaduras, trincas, vazamentos, infiltrações, bolores, descascamentos, dentre outros e não transmitem contaminantes aos alimentos. Tem inclinação em direção aos ralos, não permitindo que a água fique estagnada. Em áreas que permitem a existência de ralos, esses são escamoteáveis dotados de dispositivos que permitam seu fechamento, evitando a entrada de insetos e roedores." + "\n\n";
  } else if (piso === "naoPiso") {
    pontosOrientados.push(
      "O piso deve ser constituído de material liso, antiderrapante, resistente, impermeável, lavável e se apresentarem íntegros, conservados, livres de rachaduras, trincas, vazamentos, infiltrações, bolores, descascamentos, dentre outros e não transmitem contaminantes aos alimentos. Tem inclinação em direção aos ralos, não permitindo que a água fique estagnada. Em áreas que permitem a existência de ralos, esses devem ser escamoteáveis dotados de dispositivos que permitam seu fechamento, evitando a entrada de insetos e roedores."
    );
  } else if (piso === "nao-se-aplicaPiso") {
  }

  relatorio += "Paredes e Tetos" + "\n\n";

  const paredesTetos = document.getElementById("paredesTetos").value;

  if (paredesTetos === "simParedesTetos") {
    relatorio +=
      "As paredes e divisórias são sólidas, com acabamento liso e impermeável, não apresentam divisórias ocas, com vazios internos, ou construídas de material poroso, tal como o compensado. Se apresentam íntegros, conservados, livres de rachaduras, trincas, vazamentos, infiltrações, bolores, descascamentos, dentre outros e não transmitem contaminantes aos alimentos." + "\n\n";
  } else if (paredesTetos === "naoParedesTetos") {
    pontosOrientados.push(
      "As paredes e divisórias devem ser sólidas, com acabamento liso e impermeável, não apresentam divisórias ocas, com vazios internos, ou construídas de material poroso, tal como o compensado. Se apresentarem íntegros, conservados, livres de rachaduras, trincas, vazamentos, infiltrações, bolores, descascamentos, dentre outros e não transmitem contaminantes aos alimentos."
    );
  } else if (paredesTetos === "nao-se-aplicaPiso") {
  }

  const tetos = document.getElementById("tetos").value;

  if (tetos === "simTetos") {
    relatorio +=
      "Tetos e forros não transmitem contaminantes aos alimentos. Os acabamentos são lisos, de material não inflamável e impermeável. Se apresentam íntegros, conservados, livres de rachaduras, trincas, vazamentos, infiltrações, bolores, descascamentos, dentre outros." + "\n\n";
  } else if (tetos === "naoTetos") {
    pontosOrientados.push(
      "Tetos e forros não devem transmitir contaminantes aos alimentos. Os acabamentos  devem ser lisos, de material não inflamável e impermeável. Se apresentarem íntegros, conservados, livres de rachaduras, trincas, vazamentos, infiltrações, bolores, descascamentos, dentre outros."
    );
  } else if (tetos === "nao-se-aplicaPiso") {
  }

  relatorio += "Portas e Janelas" + "\n\n";

  const portasJanelas = document.getElementById("portasJanelas").value;

  if (portasJanelas === "simPortasJanelas") {
    relatorio +=
      "As portas e janelas estão ajustadas aos batentes e de material de fácil limpeza. ";
  } else if (portasJanelas === "naoPortasJanelas") {
    pontosOrientados.push(
      "As portas e janelas devem estar  ajustadas aos batentes e de material de fácil limpeza. "
    );
  } else if (portasJanelas === "nao-se-aplicaPortasJanelas") {
  };

const portasJanelasMilimetricas = document.getElementById("portasJanelasMilimetricas").value;

if (portasJanelasMilimetricas === "simPortasJanelasMilimetricas") {
    relatorio +=
      "As portas de entrada para as áreas de armazenamento e manipulação de alimentos possuem estrutura com telas milimétricas, para impedir o acesso de vetores e pragas urbanas, sendo removíveis para facilitar a limpeza periódica. " 
  } else if (portasJanelasMilimetricas === "naoPortasJanelasMilimetricas") {
    pontosOrientados.push(
      "As portas de entrada para as áreas de armazenamento e manipulação de alimentos devem possuir estrutura com telas milimétricas, para impedir o acesso de vetores e pragas urbanas, sendo removíveis para facilitar a limpeza periódica. "
    );
  } else if (portasJanelasMilimetricas === "nao-se-aplicaPortasJanelasMilimetricas") {
  };

const portasJanelasFechamentoAutomatico = document.getElementById("portasJanelasFechamentoAutomatico").value;

  if (portasJanelasFechamentoAutomatico === "simPortasJanelasFechamentoAutomatico") {
    relatorio +=
      "Possuem também mecanismo de fechamento automático e proteção, na parte inferior, contra insetos e roedores. " 

  } else if (portasJanelasFechamentoAutomatico === "naoPortasJanelasFechamentoAutomatico") {
    pontosOrientados.push(
      "Devem possuir estrutura com telas milimétricas, para impedir o acesso de vetores e pragas urbanas, sendo removíveis para facilitar a limpeza periódica e as portas mecanismo de fechamento automático e proteção, na parte inferior, contra insetos e roedores. "
    );
  } else if (portasJanelasFechamentoAutomatico === "nao-se-aplicaPortasJanelasFechamentoAutomatico") {
  };


const portasJanelasAberturas = document.getElementById("portasJanelasAberturas").value;

  if (portasJanelasAberturas === "simPortasJanelasAberturas") {
    relatorio +=
      "As janelas, aberturas externas, incluindo o sistema de exaustão possuem estrutura com telas milimétricas, para impedir o acesso de vetores e pragas urbanas, sendo removíveis para facilitar a limpeza periódica. ";
  } else if (portasJanelasAberturas === "naoPortasJanelasAberturas") {
    pontosOrientados.push(
      "As janelas, aberturas externas, incluindo o sistema de exaustão devem possuir estrutura com telas milimétricas, para impedir o acesso de vetores e pragas urbanas, sendo removíveis para facilitar a limpeza periódica. "
    );
  } else if (portasJanelasAberturas === "nao-se-aplicaPortasJanelasAberturas") {
  };

const portasJanelasProtecao = document.getElementById("portasJanelasProtecao").value;

  if (portasJanelasProtecao === "simPortasJanelasProtecao") {
    relatorio +=
      "Não permitem que raios solares incidam diretamente sobre os funcionários, alimentos ou equipamentos mais sensíveis ao calor." + "\n\n";
  } else if (portasJanelasProtecao === "naoPortasJanelasProtecao") {
    pontosOrientados.push(
      "As portas, janelas e aberturas não devem permitir que raios solares incidam diretamente sobre os funcionários, alimentos ou equipamentos mais sensíveis ao calor."
    );
  } else if (portasJanelasProtecao === "nao-se-aplicaPortasJanelasProtecao") {
  }

  relatorio += "Iluminação" + "\n\n";

  const iluminacao = document.getElementById("iluminacao").value;

  if (iluminacao === "simUniforme") {
    relatorio +=
      "A iluminação é uniforme, sem ofuscamento e não altera as características sensoriais dos alimentos. As lâmpadas e luminárias estão protegidas contra quedas acidentais ou explosão. A iluminação da área de preparação proporciona a visualização necessária, de forma que as atividades sejam realizadas sem comprometer a higiene e as características sensoriais dos alimentos." + "\n\n";
  } else if (iluminacao === "simLed") {
    relatorio +=
      "A iluminação é uniforme, sem ofuscamento e não altera as características sensoriais dos alimentos. As lâmpadas são de LED sendo mais seguras contra quedas e explosões. A iluminação da área de preparação proporciona a visualização necessária, de forma que as atividades sejam realizadas sem comprometer a higiene e as características sensoriais dos alimentos." + "\n\n";
  } else if (iluminacao === "naoUniforme") {
    pontosOrientados.push(
      "A iluminação deve ser uniforme, sem ofuscamento e não  deve alterar as características sensoriais dos alimentos. As lâmpadas e luminárias devem estar protegidas contra quedas acidentais ou explosão ou devem ser de LED sendo assim mais seguras. A iluminação da área de preparação deve proporcionar a visualização necessária, de forma que as atividades sejam realizadas sem comprometer a higiene e as características sensoriais dos alimentos."
    );
  } else if (iluminacao === "nao-se-aplicaIluminacao") {
  }

  const instalacaoEletrica = document.getElementById("instalacaoEletrica").value;

  if (instalacaoEletrica === "simInstalacaoEletrica") {
    relatorio +=
      "As instalações elétricas são embutidas e, quando externas, estão protegidas por tubulações presas e distantes das paredes e teto, para permitir a higienização e manutenção do ambiente." + "\n\n";
  } else if (instalacaoEletrica === "naoInstalacaoEletrica") {
    pontosOrientados.push(
      "As instalações elétricas devem estar embutidas e, quando externas, devem estar protegidas por tubulações presas e distantes das paredes e teto, para permitir a higienização e manutenção do ambiente."
    );
  } else if (instalacaoEletrica === "nao-se-aplicaInstalacaoEletrica") {
  }

  relatorio += "Ventilação" + "\n\n";

  const ventilacao = document.getElementById("ventilacao").value;

  if (ventilacao === "simVentilacao") {
    relatorio +=
      "O sistema de ventilação garante o conforto térmico, a renovação do ar e a manutenção do ambiente livre de fungos, gases, fumaça, gordura, pós, partículas em suspensão e condensação de vapores, dentre outros que possam comprometer a qualidade higiênico-sanitária do alimento." + "\n\n";
  } else if (ventilacao === "naoVentilacao") {
    pontosOrientados.push(
      "O sistema de ventilação deve garantir o conforto térmico, a renovação do ar e a manutenção do ambiente livre de fungos, gases, fumaça, gordura, pós, partículas em suspensão e condensação de vapores, dentre outros que possam comprometer a qualidade higiênico-sanitária do alimento."
    );
  } else if (ventilacao === "nao-se-aplicaVentilacao") {
  }

  const fluxoAr = document.getElementById("fluxoAr").value;

  if (fluxoAr === "simFluxoAr") {
    relatorio +=
      "Os equipamentos e os filtros para a climatização estão conservados e periodicamente sofrem manutenção e higienização e são registradas e realizadas conforme legislação específica. O fluxo de ar está direcionado da área limpa para a suja e não incide sobre os alimentos." + "\n\n";
  } else if (fluxoAr === "naoFluxoAr") {
    pontosOrientados.push(
      "Os equipamentos e os filtros para a climatização devem estar conservados e periodicamente sofrer manutenção e higienização e devem ser registradas e realizadas conforme legislação específica. O fluxo de ar deve estar direcionado da área limpa para a suja e não incidir sobre os alimentos."
    );
  } else if (fluxoAr === "nao-se-aplicaFluxoAr") {
  }

  const aspersao = document.getElementById("aspersao").value;

  if (aspersao === "simAspersao") {
    relatorio +=
      "Não são utilizados ventiladores e climatizadores com aspersão de neblina sobre os alimentos, ou nas áreas de manipulação e armazenamento." + "\n\n";
  } else if (aspersao === "naoAspersao") {
    pontosOrientados.push(
      "Não devem ser utilizados ventiladores e climatizadores com aspersão de neblina sobre os alimentos, ou nas áreas de manipulação e armazenamento."
    );
  } else if (aspersao === "nao-se-aplicaAspersao") {
  }

  relatorio += "Vestiários e Instalações sanitárias" + "\n\n";

  var vestiariosComunicacao = document.getElementById("vestiariosComunicacao")
    .value;

  if (vestiariosComunicacao === "simVestiariosComunicacao") {
    relatorio +=
      "Os vestiários dos funcionários e suas instações sanitárias estão adequados e não se comunicam diretamente com a área de armazenamento, manipulação e de distribuição, e consumo de alimentos incluindo o refeitório." + "\n\n";
  } else if (vestiariosComunicacao === "naoVestiariosComunicacao") {
    pontosOrientados.push(
      "Os vestiários dos funcionários e suas instações sanitárias devem estar adequados e não se comunicar diretamente com a área de armazenamento, manipulação e de distribuição, e consumo de alimentos incluindo o refeitório."
    );
  } else if (vestiariosComunicacao === "nao-se-aplicaVestiariosComunicacao") {
  }

  var vestiariosSeparacao = document.getElementById("vestiariosSeparacao")
    .value;

  if (vestiariosSeparacao === "simVestiariosComunicacao") {
    relatorio +=
      "São separados por gênero e as portas externas são dotadas de fechamento automático." + "\n\n";
  } else if (vestiariosSeparacao === "naoVestiariosSeparacao") {
    pontosOrientados.push(
      "Devem ser separados por gênero e as portas externas serem dotadas de fechamento automático."
    );
  } else if (vestiariosSeparacao === "nao-se-aplicaVestiariosSeparacao") {
  }

  // contatenação vestiario

  let simVestiarios = [];
  let naoVestiarios = [];

  const vestiarios = document.getElementById("vestiarios").value;
  if (vestiarios === "simVestiarios") {
    simVestiarios.push("armários individuais");
  } else if (vestiarios === "naoVestiarios") {
    naoVestiarios.push("armários individuais");
  }
  const chuveiros = document.getElementById("chuveiros").value;
  if (chuveiros === "simVestiarios") {
    simVestiarios.push("chuveiros");
  } else if (chuveiros === "naoVestiarios") {
    naoVestiarios.push("chuveiros");
  }
  const vasoSanitario = document.getElementById("vasoSanitario").value;
  if (vasoSanitario === "simVestiarios") {
    simVestiarios.push("vaso sanitário com tampa e descarga");
  } else if (vasoSanitario === "naoVestiarios") {
    naoVestiarios.push(" vaso sanitário com tampa e descarga");
  }

  const lixeiraComTampa = document.getElementById("lixeiraComTampa").value;
  if (lixeiraComTampa === "simVestiarios") {
    simVestiarios.push("possui também lixeira com tampa acionada por pedal");
  } else if (lixeiraComTampa === "naoVestiarios") {
    naoVestiarios.push(
      "devem possuir também lixeira com tampa acionada por pedal"
    );
  }

  const saboneteLiquido = document.getElementById("saboneteLiquido").value;
  if (saboneteLiquido === "simVestiarios") {
    simVestiarios.push(
      "pia com sabonete líquido, neutro, inodoro e ação antisséptica"
    );
  } else if (saboneteLiquido === "naoVestiarios") {
    naoVestiarios.push(
      "pia com sabonete líquido, neutro, inodoro e ação antisséptica"
    );
  }

  const papelToalha = document.getElementById("papelToalha").value;
  if (papelToalha === "simVestiarios") {
    simVestiarios.push("com papel toalha descartável não reciclado");
  } else if (papelToalha === "naoVestiarios") {
    naoVestiarios.push("com papel toalha descartável não reciclado");
  }

  const coletorPapel = document.getElementById("coletorPapel").value;
  if (coletorPapel === "simVestiarios") {
    simVestiarios.push("e coletor de papel acionado sem contato manual");
  } else if (coletorPapel === "naoVestiarios") {
    naoVestiarios.push("e coletor de papel acionado sem contato manual");
  }

  if (simVestiarios.length > 0) {
    relatorio +=
      "Os vestiários apresentam " + simVestiarios.join(", ") + "." + "\n\n";
  }

  if (naoVestiarios.length > 0) {
    pontosOrientados.push(
      "Os vestiários devem apresentar " + naoVestiarios.join(", ")
     + ".");
  }

  // final concatenação vestiario

  relatorio += "Instalações Sanitárias Clientes" + "\n\n";

  const sanitariosSeparacaoCliente = document.getElementById(
    "sanitariosSeparacaoCliente"
  ).value;

  if (sanitariosSeparacaoCliente === "simSanitariosSeparacaoCliente") {
    relatorio +=
      "Os sanitários dos clientes são separados por gênero e as portas externas são dotadas de fechamento automático." + "\n\n";
  } else if (sanitariosSeparacaoCliente === "naoSanitariosSeparacaoCliente") {
    pontosOrientados.push(
      "Os sanitários dos clientes devem ser separados por gênero e as portas externas devem ser dotadas de fechamento automático."
    );
  } else if (
    sanitariosSeparacaoCliente === "nao-se-aplicaSanitariosSeparacaoClientes"
  ) {
  }

  const sanitariosComunicacaoCliente = document.getElementById(
    "sanitariosComunicacaoCliente"
  ).value;

  if (sanitariosComunicacaoCliente === "simSanitariosComunicacaoCliente") {
    relatorio +=
      "Estão adequados e não possuem comunicação com as áreas de produção e armazenamento de alimentos." + "\n\n";
  } else if (
    sanitariosComunicacaoCliente === "naoSanitariosComunicacaoCliente"
  ) {
    pontosOrientados.push(
      "Devem estar adequados não possuindo comunicação com as áreas de produção e armazenamento de alimentos."
    );
  } else if (
    sanitariosComunicacaoCliente ===
    "nao-se-aplicaSanitariosComunicacaoClientes"
  ) {
  }

  let simSanitariosClientes = [];
  let naoSanitariosClientes = [];

  var vasoSanitarioClientes = document.getElementById("vasoSanitarioClientes")
    .value;
  if (vasoSanitarioClientes === "simSanitarioClientes") {
    simSanitariosClientes.push("vaso sanitário com tampa e descarga");
  } else if (vasoSanitarioClientes === "naoSanitariosClientes") {
    naoSanitariosClientes.push("vaso sanitário com tampa e descarga");
  }

  const lixeiraComTampaClientes = document.getElementById(
    "lixeiraComTampaClientes"
  ).value;
  if (lixeiraComTampaClientes === "simSanitariosClientes") {
    simSanitariosClientes.push(
      "lixeira com tampa acionada por pedal"
    );
  } else if (lixeiraComTampaClientes === "naoSanitariosClientes") {
    naoSanitariosClientes.push(
      "lixeira com tampa acionada por pedal"
    );
  }

  const saboneteLiquidoClientes = document.getElementById(
    "saboneteLiquidoClientes"
  ).value;
  if (saboneteLiquidoClientes === "simSanitariosClientes") {
    simSanitariosClientes.push(
      "pia com sabonete líquido, neutro, inodoro e ação antisséptica"
    );
  } else if (saboneteLiquidoClientes === "naoSanitariosClientes") {
    naoSanitariosClientes.push(
      "pia com sabonete líquido, neutro, inodoro e ação antisséptica "
    );
  }

  var papelToalhaClientes = document.getElementById("papelToalhaClientes")
    .value;
  if (papelToalhaClientes === "simSanitariosClientes") {
    simSanitariosClientes.push("papel toalha descartável não reciclado");
  } else if (papelToalhaClientes === "naoSanitariosClientes") {
    naoSanitariosClientes.push("papel toalha descartável não reciclado");
  }

  var coletorPapelClientes = document.getElementById("coletorPapelClientes")
    .value;
  if (coletorPapelClientes === "simSanitariosClientes") {
    simSanitariosClientes.push(
      "e coletor de papel acionado sem contato manual"
    );
  } else if (coletorPapelClientes === "naoSanitariosClientes") {
    naoSanitariosClientes.push(
      "e coletor de papel acionado sem contato manual"
    );
  }

  if (simSanitariosClientes.length > 0) {
    relatorio +=
      "Os Sanitários dos clientes apresentam:" +
      simSanitariosClientes.join(", " + ".");
  }

  if (naoSanitariosClientes.length > 0) {
    pontosOrientados.push(
      "Os sanitários dos clientes devem apresentar: " +
        naoSanitariosClientes.join(", ")
     + ".");
  }

  relatorio += "Área Distribuição, Consumação e Refeitório" + "\n\n";
  // Concatenação Área de Distribuição, consumo e refeitório

  let simConsumacao = [];
  let naoConsumacao = [];

  const areaDistribuicao = document.getElementById("areaDistribuicao").value;
  if (areaDistribuicao === "simConsumacao") {
    simConsumacao.push("área de distribuição");
  } else if (areaDistribuicao === "naoConsumacao") {
    naoConsumacao.push(" área de distribuição  ");
  }

  const areaConsumo = document.getElementById("areaConsumo").value;
  if (areaConsumo === "simConsumacao") {
    simConsumacao.push(
      "área de consumação de alimentos destinada aos clientes"
    );
  } else if (areaConsumo === "naoConsumacao") {
    naoConsumacao.push(
      "área de consumação de alimentos destinada aos clientes"
    );
  }

  const areaRefeitorio = document.getElementById("areaRefeitorio").value;
  if (areaRefeitorio === "simConsumacao") {
    simConsumacao.push("refeitório para os funcionários");
  } else if (areaRefeitorio === "naoConsumacao") {
    naoConsumacao.push("refeitório para os funcionários ");
  }

  if (simConsumacao.length > 0) {
    relatorio +=
      "O estabelecimento possui " + simConsumacao.join(", ") + "." + "\n\n";
  }

  if (naoConsumacao.length > 0) {
    pontosOrientados.push(
      "O estabelecimento deve possuir " + naoConsumacao.join(", ")
     + ".");
  }

  // concatenação área de consumo
  const areaLavatorio = document.getElementById("areaLavatorio").value;

  if (areaLavatorio === "simLavatorio") {
    relatorio +=
      "Existem lavatórios para a higienização das mãos dos consumidores próximo " +
      simConsumacao.join(" , " + ".");
  } else if (areaLavatorio === "naoLavatorio") {
    pontosOrientados.push(
      "Devem existir lavatórios para a higienização das mãos dos consumidores próximo "
    ) +
      simConsumacao.join(" , " + ".");
  } else if (areaLavatorio === "nao-se-aplicaLavatorio") {
  }

  var refeicaoColaborador = document.getElementById("refeicaoColaborador")
    .value;

  if (refeicaoColaborador === "simRefeicaoColaborador") {
    relatorio += "A empresa fornece a alimentação para o funcionário" + "\n\n";
  } else if (refeicaoColaborador === "naoRefeicaoColaborador") {
    relatorio +=
      "Cada colaborador é responsável por levar a sua própria refeição" + "\n\n";
  } else if (refeicaoColaborador === "nao-se-aplicaRefeicaoColaborador") {
  }

  relatorio += "Documentação Apresentada" + "\n\n";

  const doctoManual = document.getElementById("doctoManual").value;
  const dadosDoctoMbf = document.getElementById("dadosDoctoMbf").value;
  if (doctoManual === "simDoctoManual") {
    relatorio += "Manual de Boas Práticas: " + dadosDoctoMbf + "\n\n";
  } else if (doctoManual === "naoDoctoManual") {
    pontosOrientados.push("Manual de Boas Práticas");
  } else if (doctoManual === "nao-se-aplicaDoctoManual") {
  }

  const doctoPops = document.getElementById("doctoPops").value;
  const dadosDoctoPops = document.getElementById("dadosDoctoPops").value;
  if (doctoPops === "simDoctoPops") {
    relatorio += "POP'S: " + dadosDoctoPops + "\n\n";
  } else if (doctoPops === "naoDoctoPops") {
    pontosOrientados.push("POP'S");
  } else if (doctoPops === "nao-se-aplicaDoctoPops") {
  }

  const doctoPcmso = document.getElementById("doctoPcmso").value;
  const dadosDoctoPcmso = document.getElementById("dadosDoctoPcmso").value;
  if (doctoPcmso === "simDoctoPcmso") {
    relatorio += "PCMSO: " + dadosDoctoPcmso + "\n\n";
  } else if (doctoPcmso === "naoDoctoPcmso") {
    pontosOrientados.push("PCMSO");
  } else if (doctoPcmso === "nao-se-aplicaDocto") {
  }

  const doctoPgr = document.getElementById("doctoPgr").value;
  const dadosDoctoPgr = document.getElementById("dadosDoctoPgr").value;
  if (doctoPgr === "simDoctoPgr") {
    relatorio += "PGR: " + dadosDoctoPgr + "\n\n";
  } else if (doctoPgr === "naoDoctoPgr") {
    pontosOrientados.push("P G R");
  } else if (doctoPgr === "nao-se-aplicaDocto") {
  }

  const doctoAso = document.getElementById("doctoAso").value;
  const dadosDoctoAso = document.getElementById("dadosDoctoAso").value;
  if (doctoAso === "simDoctoAso") {
    relatorio += "ASO/Carteira de Saúde " + dadosDoctoAso + "\n\n";
  } else if (doctoAso === "naoDoctoAso") {
    pontosOrientados.push("ASO/Carteira de Saúde");
  } else if (doctoAso === "nao-se-aplicaDoctoAso") {
  }

  const doctoManutencao = document.getElementById("doctoManutencao").value;
  var dadosDoctoManutencao = document.getElementById("dadosDoctoManutencao")
    .value;
  if (doctoManutencao === "simDoctoManutencao") {
    relatorio +=
      "Comprovantes de Manutençao Preventiva e Corretiva: " +
      dadosDoctoManutencao + "\n\n";
  } else if (doctoManutencao === "naoDoctoManutencao") {
    pontosOrientados.push(
      "Manutenção preventiva e/ou corretiva nos equipamentos"
    );
  } else if (doctoManutencao === "nao-se-aplicaDocto") {
  }

  const doctoPlanilhas = document.getElementById("doctoPlanilhas").value;
  var dadosDoctoPlanilhas = document.getElementById("dadosDoctoPlanilhas")
    .value;
  if (doctoPlanilhas === "simDoctoPlanilhas") {
    relatorio +=
      "Planilhas de Controle de Temperatura de equipamentos, refrigeradores, recebimento e transporte: " +
      dadosDoctoPlanilhas + "\n\n";
  } else if (doctoPlanilhas === "naoDoctoPlanilhas") {
    pontosOrientados.push(
      "Planilhas de Controle de Temperatura de equipamentos, refrigeradores, recebimento e transporte."
    );
  } else if (doctoPlanilhas === "nao-se-aplicaDoctoPlanilhas") {
  }

  const doctoCalibracao = document.getElementById("doctoCalibracao").value;
  var dadosDoctoCalibracao = document.getElementById("dadosDoctoCalibracao")
    .value;
  if (doctoCalibracao === "simDoctoCalibracao") {
    relatorio +=
      "Certificado de calibração de Equipamentos: Termômetros e/ou Balanças: " +
      dadosDoctoCalibracao + "\n\n";
  } else if (doctoCalibracao === "naoDoctoCalibracao") {
    pontosOrientados.push(
      "Certificado de calibração dos equipamentos (Termômetros e/ou Balanças)"
    ) +
      dadosDoctoCalibracao + "\n\n";
  } else if (doctoCalibracao === "nao-se-aplicaDoctoCalibracao") {
  }

  const doctoPotabilidade = document.getElementById("doctoPotabilidade").value;
  var dadosDoctoPotabilidade = document.getElementById("dadosDoctoPotabilidade")
    .value;
  if (doctoPotabilidade === "simDoctoPotabilidade") {
    relatorio +=
      "Certificado de Potabilidade da água: " + dadosDoctoPotabilidade + "\n\n";
  } else if (doctoPotabilidade === "naoDoctoPotabilidade") {
    pontosOrientados.push(
      "Certificado de Potabilidade da água"
    );
  } else if (doctoPotabilidade === "nao-se-aplicaDoctoPotabilidade") {
  }

  const doctoCaixadagua = document.getElementById("doctoCaixadagua").value;
  var dadosDoctoCaixadagua = document.getElementById("dadosDoctoCaixadagua")
    .value;
  if (doctoCaixadagua === "simDoctoCaixadagua") {
    relatorio +=
      "Certificado de Higienização da Caixa D'água: " +
      dadosDoctoCaixadagua + "\n\n";
  } else if (doctoCaixadagua === "naoDoctoCaixadagua") {
    pontosOrientados.push("Higienização da Caixa D'água");
  } else if (doctoCaixadagua === "nao-se-aplicaDoctoCaixadagua") {
  }

  const doctoPragas = document.getElementById("doctoPragas").value;
  const dadosDoctoPragas = document.getElementById("dadosDoctoPragas").value;
  if (doctoPragas === "simDoctoPragas") {
    relatorio +=
      "Certificado de Execução do Controle de Pragas: " +
      dadosDoctoPragas + "\n\n";
  } else if (doctoPragas === "naoDoctoPragas") {
    pontosOrientados.push(
      "Execução do Controle de Pragas"
    );
  } else if (doctoPragas === "nao-se-aplicaDoctoPragas") {
  }

  const doctoResiduos = document.getElementById("doctoResiduos").value;
  const dadosDoctoResiduos = document.getElementById("dadosDoctoResiduos").value;
  if (doctoResiduos === "simDoctoResiduos") {
    relatorio +=
      "Retirada de Resíduos (Óleo, recicláveis, dentre outros) " +
      dadosDoctoResiduos + "\n\n";
  } else if (doctoResiduos === "naoDoctoResiduos") {
    pontosOrientados.push(
      "Comprovante de Retirada dos Resíduos (Óleos, recicláveis, dentre outros)"
    );
  } else if (doctoResiduos === "nao-se-aplicaDoctoResiduos") {
  }

  const doctoClimatizacao = document.getElementById("doctoClimatizacao").value;
  var dadosDoctoClimatizacao = document.getElementById("dadosDoctoClimatizacao")
    .value;
  if (doctoClimatizacao === "simDoctoClimatizacao") {
    relatorio +=
      "Certificado de Manutenção e Higienização de Equipamentos de Climatização: " +
      dadosDoctoClimatizacao + "\n\n";
  } else if (doctoClimatizacao === "naoDoctoClimatizacao") {
    pontosOrientados.push(
      "Certificado de manutenção e higienização dos equipamentos de climatização"
    );
  } else if (doctoClimatizacao === "nao-se-aplicaDoctoClimatizacao") {
  }

  const doctoTreinamento = document.getElementById("doctoTreinamento").value;
  var dadosDoctoTreinamento = document.getElementById("dadosDoctoTreinamento")
    .value;
  if (doctoTreinamento === "simDoctoTreinamento") {
    relatorio +=
      "Curso de Boas Práticas/Treinamento: " + dadosDoctoTreinamento + "\n\n";
  } else if (doctoTreinamento === "naoDoctoTreinamento") {
    pontosOrientados.push(
      "Curso de Boas Práticas/ Treinamento para os manipuladores de alimentos"
    );
  } else if (doctoTreinamento === "nao-se-aplicaDoctoTreinamento") {
  }

  relatorio += "PONTOS ORIENTADOS A PROVIDENCIAR:" + "\n\n";
  for (var i = 0; i < pontosOrientados.length; i++) {
    relatorio += " " + pontosOrientados[i] + "\n\n";
  }

  //
  relatorio += "Conclusão" + "\n\n";

  relatorio +=
    "De acordo com vistoria o estabelecimento possui condições satisfatórias conforme solicitado para exercer as atividades de:" + "\n\n" +
    atividadesTexto + "\n\n";

  relatorio += "LEGISLAÇÕES EMPREGADAS" + "\n\n";

  relatorio += "•	DECRETO ESTADUAL 12.342/78" + "\n";
  relatorio += "•	LEI ESTADUAL 10.083/98" + "\n";
  relatorio += "•	PORTARIA CVS 5/2013" + "\n";
  relatorio += "•	RDC 216/2004" + "\n";


  document.getElementById("relatorio").innerText = relatorio;
  console.log(relatorio);

  // Cria um blob com o conteúdo
  var blob = new Blob([relatorio], { type: "text" });

  // Cria um link temporário para download
  var link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "relatorio.doc";
  link.click();
});

//
