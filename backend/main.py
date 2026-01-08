from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any
from collections import defaultdict

app = FastAPI()

# Add CORS middleware to allow frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # React dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class PipelineRequest(BaseModel):
    nodes: List[Dict[str, Any]]
    edges: List[Dict[str, Any]]


class PipelineResponse(BaseModel):
    num_nodes: int
    num_edges: int
    is_dag: bool


def is_dag(nodes: List[Dict], edges: List[Dict]) -> bool:
    """
    Check if the pipeline forms a Directed Acyclic Graph (DAG).
    Uses Kahn's algorithm (topological sort via BFS) for cycle detection.
    """
    if not nodes:
        return True  # Empty graph is a DAG
    
    # Build adjacency list and in-degree count
    # Extract node IDs
    node_ids = {node['id'] for node in nodes}
    
    # Build graph from edges
    adj = defaultdict(list)  # node -> list of nodes it points to
    in_degree = defaultdict(int)  # node -> number of incoming edges
    
    # Initialize in_degree for all nodes
    for node_id in node_ids:
        in_degree[node_id] = 0
    
    # Process edges
    for edge in edges:
        source = edge.get('source')
        target = edge.get('target')
        
        if source in node_ids and target in node_ids:
            adj[source].append(target)
            in_degree[target] += 1
    
    # Kahn's algorithm: start with nodes that have no incoming edges
    queue = [node_id for node_id in node_ids if in_degree[node_id] == 0]
    visited_count = 0
    
    while queue:
        current = queue.pop(0)
        visited_count += 1
        
        for neighbor in adj[current]:
            in_degree[neighbor] -= 1
            if in_degree[neighbor] == 0:
                queue.append(neighbor)
    
    # If we visited all nodes, there's no cycle (it's a DAG)
    return visited_count == len(node_ids)


@app.get('/')
def read_root():
    return {'Ping': 'Pong'}


@app.post('/pipelines/parse')
def parse_pipeline(pipeline: PipelineRequest) -> PipelineResponse:
    """
    Parse a pipeline and return analysis results.
    
    Returns:
        - num_nodes: Number of nodes in the pipeline
        - num_edges: Number of edges in the pipeline  
        - is_dag: Whether the pipeline forms a Directed Acyclic Graph
    """
    num_nodes = len(pipeline.nodes)
    num_edges = len(pipeline.edges)
    dag_check = is_dag(pipeline.nodes, pipeline.edges)
    
    return PipelineResponse(
        num_nodes=num_nodes,
        num_edges=num_edges,
        is_dag=dag_check
    )
