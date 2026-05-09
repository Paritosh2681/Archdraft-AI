import os
from llama_index.core import VectorStoreIndex, SimpleDirectoryReader, StorageContext
from llama_index.llms.ollama import Ollama
from llama_index.embeddings.ollama import OllamaEmbedding
from llama_index.core.settings import Settings

# Configuration for Offline RAG
# pip install llama-index-llms-ollama llama-index-embeddings-ollama

def setup_rag():
    # Use local Ollama for both LLM and Embeddings
    Settings.llm = Ollama(model="llama3", request_timeout=360.0)
    Settings.embed_model = OllamaEmbedding(model_name="llama3")

def index_documents(directory_path: str):
    documents = SimpleDirectoryReader(directory_path).load_data()
    index = VectorStoreIndex.from_documents(documents)
    return index.as_query_engine()

# Example usage pattern
# query_engine = index_documents("./project_data")
# response = query_engine.query("What is the fire resistance rating of the main atrium glass?")
