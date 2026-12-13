// Código de apoyo que se carga antes de la solución del usuario en los problemas de entrevistas.
export const LISTA = `
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def de_lista(valores):
    """Construye una lista enlazada a partir de una lista de Python."""
    cabeza = None
    for v in reversed(valores):
        cabeza = ListNode(v, cabeza)
    return cabeza

def a_lista(nodo):
    """Convierte una lista enlazada en una lista de Python."""
    out = []
    while nodo:
        out.append(nodo.val)
        nodo = nodo.next
    return out
`

export const ARBOL = `
from collections import deque

class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def de_niveles(valores):
    """Construye un árbol a partir de sus valores por niveles (None = hueco)."""
    if not valores or valores[0] is None:
        return None
    raiz = TreeNode(valores[0])
    cola, i = deque([raiz]), 1
    while cola and i < len(valores):
        nodo = cola.popleft()
        if i < len(valores) and valores[i] is not None:
            nodo.left = TreeNode(valores[i])
            cola.append(nodo.left)
        i += 1
        if i < len(valores) and valores[i] is not None:
            nodo.right = TreeNode(valores[i])
            cola.append(nodo.right)
        i += 1
    return raiz

def a_niveles(raiz):
    """Convierte un árbol en su lista por niveles (None = hueco)."""
    out, cola = [], deque([raiz])
    while cola:
        n = cola.popleft()
        if n:
            out.append(n.val)
            cola.append(n.left)
            cola.append(n.right)
        else:
            out.append(None)
    while out and out[-1] is None:
        out.pop()
    return out
`
