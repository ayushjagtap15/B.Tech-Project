from typing import List

def document_retriever_func(query: str, retriever) -> str:
    """Retrieve top-k documents relevant to the enriched query from specific documents."""
    if retriever is None:
        raise ValueError("Retriever not provided.")
    
    try:
        print(f"DEBUG: Attempting to retrieve documents for query: {query[:100]}")
        results = retriever.invoke(query)
        print(f"DEBUG: Retrieved {len(results)} documents")
        
        if not results:
            print("WARNING: No documents retrieved from retriever")
            return ""
        
        # Join top-k docs into one string
        retrieved_text = "\n\n".join([doc.page_content for doc in results])
        print(f"DEBUG: Retrieved text length: {len(retrieved_text)} characters")
        return retrieved_text
        
    except Exception as e:
        print(f"ERROR in document_retriever_func: {str(e)}")
        import traceback
        traceback.print_exc()
        raise

def get_retrieved_metadata(query: str, retriever) -> List[dict]:
    """Get metadata of retrieved documents"""
    if retriever is None:
        raise ValueError("Retriever not provided.")
    
    try:
        results = retriever.invoke(query)
        metadata_list = [doc.metadata for doc in results]
        print(f"DEBUG: Retrieved metadata for {len(metadata_list)} documents")
        return metadata_list
        
    except Exception as e:
        print(f"ERROR in get_retrieved_metadata: {str(e)}")
        import traceback
        traceback.print_exc()
        return []
