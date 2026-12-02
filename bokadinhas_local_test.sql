PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS usuarios (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome_exibicao VARCHAR(120) NOT NULL,
    arroba VARCHAR(60) NOT NULL UNIQUE,
    email VARCHAR(160) NOT NULL UNIQUE,
    senha_hash VARCHAR(255),
    cidade_padrao VARCHAR(100) DEFAULT 'Sao Paulo, SP',
    bio TEXT,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS categorias (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug VARCHAR(50) NOT NULL UNIQUE,
    nome VARCHAR(80) NOT NULL
);

CREATE TABLE IF NOT EXISTS barraquinhas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome VARCHAR(140) NOT NULL,
    categoria_id INTEGER NOT NULL,
    setor VARCHAR(80) NOT NULL,
    endereco VARCHAR(200) NOT NULL,
    horario_funcionamento VARCHAR(140) NOT NULL,
    descricao TEXT NOT NULL,
    nota_media DECIMAL(2,1) DEFAULT 5.0,
    total_avaliacoes INTEGER DEFAULT 0,
    cadastrado_por INTEGER,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (categoria_id) REFERENCES categorias(id),
    FOREIGN KEY (cadastrado_por) REFERENCES usuarios(id)
);

CREATE TABLE IF NOT EXISTS barraquinha_imagens (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    barraquinha_id INTEGER NOT NULL,
    url_ou_data_uri TEXT NOT NULL,
    legenda VARCHAR(140),
    ordem INTEGER DEFAULT 1,
    FOREIGN KEY (barraquinha_id) REFERENCES barraquinhas(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS avaliacoes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    barraquinha_id INTEGER NOT NULL,
    usuario_id INTEGER NOT NULL,
    nota_geral DECIMAL(2,1) NOT NULL CHECK (nota_geral >= 1.0 AND nota_geral <= 5.0),
    nota_bebidas DECIMAL(2,1) NOT NULL CHECK (nota_bebidas >= 1.0 AND nota_bebidas <= 5.0),
    nota_comida DECIMAL(2,1) NOT NULL CHECK (nota_comida >= 1.0 AND nota_comida <= 5.0),
    nota_qualidade DECIMAL(2,1) NOT NULL CHECK (nota_qualidade >= 1.0 AND nota_qualidade <= 5.0),
    comentario TEXT NOT NULL,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (barraquinha_id) REFERENCES barraquinhas(id) ON DELETE CASCADE,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS favoritos (
    usuario_id INTEGER NOT NULL,
    barraquinha_id INTEGER NOT NULL,
    salvo_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (usuario_id, barraquinha_id),
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
    FOREIGN KEY (barraquinha_id) REFERENCES barraquinhas(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS posts_comunidade (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    usuario_id INTEGER NOT NULL,
    barraquinha_id INTEGER,
    conteudo TEXT NOT NULL,
    curtidas INTEGER DEFAULT 0,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
    FOREIGN KEY (barraquinha_id) REFERENCES barraquinhas(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS sessoes_usuario (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    usuario_id INTEGER NOT NULL,
    token_sessao VARCHAR(120) NOT NULL UNIQUE,
    ativo INTEGER DEFAULT 1,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS dispositivo_acessos (
    device_id VARCHAR(120) PRIMARY KEY,
    primeira_vez_respondida INTEGER,
    is_primeira_vez INTEGER,
    introducao_vista INTEGER DEFAULT 0,
    primeiro_acesso_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    ultimo_acesso_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_barraquinhas_nome ON barraquinhas(nome);
CREATE INDEX IF NOT EXISTS idx_barraquinhas_setor ON barraquinhas(setor);
CREATE INDEX IF NOT EXISTS idx_avaliacoes_barraquinha ON avaliacoes(barraquinha_id, criado_em DESC);
CREATE INDEX IF NOT EXISTS idx_posts_recentes ON posts_comunidade(criado_em DESC, id DESC);

INSERT OR IGNORE INTO usuarios (id, nome_exibicao, arroba, email, senha_hash, cidade_padrao, bio) VALUES
(1, 'Nome do perfil', '@nome_do_perfil', 'usuario@bokadinhas.com', 'demo_123', 'Sao Paulo, SP', 'Explorador de street food e barraquinhas de rua.'),
(2, 'Carlos Burguer', '@carlos_burguer', 'carlos@bokadinhas.com', 'demo_123', 'Sao Paulo, SP', 'Especialista em lanches de chapa e podroes.'),
(3, 'Mari Gourmet', '@mari_gourmet', 'mari@bokadinhas.com', 'demo_123', 'Sao Paulo, SP', 'Cacadora de doces, churros e sobremesas de rua.');

INSERT OR IGNORE INTO categorias (id, slug, nome) VALUES
(1, 'lanches', 'Lanches & Podroes'),
(2, 'salgados', 'Salgados & Fritos'),
(3, 'doces', 'Doces & Sobremesas'),
(4, 'bebidas', 'Bebidas & Caldos');

INSERT OR IGNORE INTO barraquinhas (id, nome, categoria_id, setor, endereco, horario_funcionamento, descricao, nota_media, total_avaliacoes, cadastrado_por) VALUES
(1, 'Cachorro-quente do Joarez', 1, 'Centro', 'Rua Marechal Deodoro, 420', 'Segunda a Sabado, das 18h as 02h', 'Pure de batata caseiro e linguica artesanal grelhada na chapa.', 4.8, 128, 1),
(2, 'Pastel da Feira Central', 2, 'Centro', 'Praca da Republica, 95', 'Terca a Domingo, das 08h as 16h', 'Pasteis crocantes feitos na hora com caldo de cana gelado.', 4.9, 214, 2),
(3, 'Churros do Chaves', 3, 'Zona Sul', 'Av. Santo Amaro, 1480', 'Quarta a Domingo, das 16h as 23h', 'Churros com doce de leite artesanal e chocolate.', 4.6, 89, 3),
(4, 'Espetinho do Gordao', 2, 'Zona Norte', 'Av. Braz Leme, 810', 'Quinta a Domingo, das 18h30 as 01h', 'Espetos na brasa com farofa e vinagrete.', 4.7, 162, 1);

INSERT OR IGNORE INTO barraquinha_imagens (id, barraquinha_id, url_ou_data_uri, legenda, ordem) VALUES
(1, 1, 'assets/joarez-hotdog.svg', 'Cachorro-quente do Joarez - Destaque', 1),
(2, 2, 'assets/pastel-feira.svg', 'Pastel da Feira Central - Destaque', 1),
(3, 3, 'assets/churros-chaves.svg', 'Churros do Chaves - Destaque', 1),
(4, 4, 'assets/espetinho-gordao.svg', 'Espetinho do Gordao - Destaque', 1);

INSERT OR IGNORE INTO avaliacoes (id, barraquinha_id, usuario_id, nota_geral, nota_bebidas, nota_comida, nota_qualidade, comentario) VALUES
(1, 1, 1, 5.0, 4.8, 5.0, 4.9, 'Atendimento rapido e lanche muito bem servido.');

INSERT OR IGNORE INTO favoritos (usuario_id, barraquinha_id) VALUES (1, 1);

INSERT OR IGNORE INTO posts_comunidade (id, usuario_id, barraquinha_id, conteudo, curtidas) VALUES
(1, 2, 1, 'Simplesmente o melhor podrao da zona norte! Molho especial e atendimento rapido.', 14),
(2, 3, 3, 'Adicionei a barraquinha de churros da esquina. Vale a pena provar o doce de leite.', 21);

INSERT OR IGNORE INTO dispositivo_acessos (device_id, primeira_vez_respondida, is_primeira_vez, introducao_vista) VALUES
('device-demo-001', 1, 1, 1);