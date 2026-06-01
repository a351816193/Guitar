from typing import Generic, List, TypeVar

from pydantic import BaseModel, Field


class PageParams(BaseModel):
    page: int = Field(default=1, ge=1)
    page_size: int = Field(default=10, ge=1, le=100)
    keyword: str | None = None


class PageMeta(BaseModel):
    total: int
    page: int
    page_size: int


T = TypeVar("T")


class PageResponse(BaseModel, Generic[T]):
    items: List[T]
    meta: PageMeta
