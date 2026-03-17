import requests
from bs4 import BeautifulSoup
from pypdf import PdfReader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from app.vectordb.services import store_text


def ingest_text(text: str):

    chunks = split_text(text)

    for chunk in chunks:
        store_text(chunk)


def split_text(text: str):

    splitter = RecursiveCharacterTextSplitter(
        chunk_size=500,
        chunk_overlap=100
    )

    return splitter.split_text(text)


def load_webpage(url: str):

    response = requests.get(url)
    soup = BeautifulSoup(response.text, "html.parser")

    return soup.get_text()


def load_pdf(path: str):

    reader = PdfReader(path)

    text = ""

    for page in reader.pages:
        text += page.extract_text()

    return text

def ingest_from_url(url: str):

    text = load_webpage(url)

    ingest_text(text)


def ingest_from_pdf(path: str):

    text = load_pdf(path)

    ingest_text(text)