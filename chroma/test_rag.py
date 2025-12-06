#!/usr/bin/env python3
"""Test script to debug RAG engine issues"""

import os
import sys
sys.path.append('.')

# Test if we can create a simple mock RAG engine without sentence transformers
from typing import List, Dict, Any
import chromadb
from chromadb.config import Settings

class MockRAGEngine:
    def __init__(self):
        # Initialize ChromaDB client
        self.persist_directory = "./test_chroma_db"
        os.makedirs(self.persist_directory, exist_ok=True)
        
        self.client = chromadb.PersistentClient(
            path=self.persist_directory,
            settings=Settings(allow_reset=True)
        )
    
    def _get_or_create_collection(self, collection_name: str):
        """Get or create a ChromaDB collection."""
        try:
            collection = self.client.get_collection(name=collection_name)
        except:
            collection = self.client.create_collection(
                name=collection_name,
                metadata={"hnsw:space": "cosine"}
            )
        return collection
    
    def add_documents(self, documents: List[Dict[str, Any]], collection_name: str = "default") -> List[str]:
        """Add documents to the vector database."""
        print(f"MockRAGEngine: Adding {len(documents)} documents to collection '{collection_name}'")
        
        if not documents:
            print("ERROR: Documents list is empty!")
            return []
        
        collection = self._get_or_create_collection(collection_name)
        
        # Extract document IDs, texts, and metadata
        ids = [doc["id"] for doc in documents]
        texts = [doc["text"] for doc in documents]
        metadatas = [doc["metadata"] for doc in documents]
        
        print(f"Document IDs: {ids[:3]}...")  # Show first 3
        print(f"Text lengths: {[len(t) for t in texts]}")
        
        # For testing, create simple dummy embeddings
        # In real RAG, these would come from sentence transformers
        embeddings = [[0.1, 0.2, 0.3] for _ in texts]  # Dummy 3D embeddings
        
        # Add documents to the collection
        collection.add(
            ids=ids,
            embeddings=embeddings,
            documents=texts,
            metadatas=metadatas
        )
        
        print(f"Successfully added {len(ids)} documents")
        return ids

def test_mock_rag():
    """Test with mock RAG engine"""
    from document_processor import process_document
    
    # Create test content
    test_content = "This is a longer test document. It has multiple sentences. We want to see if it gets processed correctly into chunks. This should create multiple chunks if the text is long enough."
    test_filename = "test.txt"
    file_content = test_content.encode('utf-8')
    content_type = "text/plain"
    
    print("=== Testing Document Processing ===")
    chunks = process_document(file_content, test_filename, content_type)
    print(f"Generated {len(chunks)} chunks")
    
    if not chunks:
        print("ERROR: No chunks generated!")
        return
    
    print("\n=== Testing RAG Engine ===")
    rag_engine = MockRAGEngine()
    doc_ids = rag_engine.add_documents(chunks, "test_collection")
    
    print(f"\nFinal result: {len(doc_ids)} document IDs returned")
    print(f"Document IDs: {doc_ids}")
    
    if not doc_ids:
        print("ERROR: No document IDs returned!")
    else:
        print("SUCCESS: Documents added successfully!")

if __name__ == "__main__":
    test_mock_rag()