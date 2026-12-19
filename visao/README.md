# Servidor de visão

Servidor em Python que recebe a imagem da câmera e devolve a posição, o ângulo e a confiança do alvo. Usa o YOLOE-11s-seg, que procura os objetos pelo nome, sem treino próprio.

## Instalação

Na pasta `server`, com Python 3:

```
python -m venv venv
venv\Scripts\pip install -r requirements.txt
Iniciar.bat
```

Na primeira vez, o programa baixa os pesos do modelo. O painel em http://127.0.0.1:8000 mostra a última imagem com o resultado.

Para testar a comunicação sem o YOLO:

```
venv\Scripts\python yolo_server.py --detector opencv
```

## Opções

| Opção | Uso |
|---|---|
| `--conf` | Confiança mínima |
| `--imgsz` | Tamanho da imagem no modelo |
| `--comp-class` | Nomes usados para achar o componente |
| `--pad-class` | Nomes usados para achar a placa |

## Testes

```
pip install pytest httpx
python -m pytest tests/test_server.py
node tests/test_js_logic.js
java tests/JavaHttpCheck.java http://127.0.0.1:8000
```

O último precisa do servidor aberto.
