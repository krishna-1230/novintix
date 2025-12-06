#!/usr/bin/env python3
"""Test script to debug document processing issues"""

import os
import sys
sys.path.append('.')

from document_processor import process_document

def test_with_sample_file():
    """Test document processing with a sample text file"""
    # Create a simple test file
    test_content = "This is a test document. It has multiple sentences. We want to see if it gets processed correctly into chunks."
    test_filename = "test.txt"
    
    # Convert to bytes as the upload would
    file_content = test_content.encode('utf-8')
    content_type = "text/plain"
    
    print(f"Testing with file: {test_filename}")
    print(f"Content: {test_content}")
    print(f"Content type: {content_type}")
    print(f"Content size: {len(file_content)} bytes")
    
    # Process the document
    chunks = process_document(file_content, test_filename, content_type)
    
    print(f"\nResults:")
    print(f"Number of chunks: {len(chunks)}")
    
    if chunks:
        for i, chunk in enumerate(chunks):
            print(f"\nChunk {i + 1}:")
            print(f"  ID: {chunk['id']}")
            print(f"  Text: {chunk['text'][:100]}...")
            print(f"  Metadata: {chunk['metadata']}")
    else:
        print("ERROR: No chunks generated!")
        
    return chunks

if __name__ == "__main__":
    chunks = test_with_sample_file()