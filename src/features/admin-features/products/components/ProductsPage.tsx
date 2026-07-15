// admin-features/products/ProductsPage.tsx
import { useState } from "react";
import { ProductsHeader } from "../components/ProductsHeader";
import { CategoryTabs, type Category } from "../components/CategoryTabs";
import { ProductsFilters } from "../components/ProductsFilters";
import { ProductsTable } from "../components/ProductsTable";
import { ProductsGrid } from "../components/ProductsGrid";
import { ProductDetailsPanel } from "../components/ProductDetailsPanel";
import type { ProductFilterState } from "../../../../data/products";
import type { Product } from "../../../../data/products";

// Sinh dữ liệu mẫu khớp Prisma Backend
const generateMockProducts = (): Product[] => {
  const categories = ["Thiết bị điện tử", "Thời trang", "Đồ gia dụng"];
  const baseNames = [
    "Tai nghe không dây Bluetooth",
    "Smart TV Ultra HD 4K",
    "Laptop Gaming Pro 15 inch",
    "Chuột không dây Silent",
    "Ổ cứng SSD 1TB ngoài",
  ];

  return Array.from({ length: 15 }).map((_, index) => {
    const id = index + 1;
    const name = `${baseNames[index % baseNames.length]} (v${id})`;
    const slug = name
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/[^a-z0-9]+/g, "-");

    return {
      id,
      name,
      slug,
      price: Math.floor(Math.random() * 5000000) + 200000,
      description: `Mô tả sản phẩm ${name}. Dữ liệu thực từ database.`,
      status: index % 3 === 0 ? "INACTIVE" : "ACTIVE",
      categoryName: categories[index % categories.length],
      stock: Math.floor(Math.random() * 80),
    };
  });
};
export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>(generateMockProducts());
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"table" | "grid">("table");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  // Bộ lọc tìm kiếm
  const [filters, setFilters] = useState<ProductFilterState>({
    search: "",
    status: "all",
  });

  // Phân trang
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const categories: Category[] = [
    { id: "all", name: "Tất cả danh mục" },
    { id: "electronic", name: "Thiết bị điện tử" },
    { id: "fashion", name: "Thời trang" },
    { id: "household", name: "Đồ gia dụng" },
  ];

  const handleClearFilters = () => {
    setFilters({ search: "", status: "all" });
    setActiveCategory("all");
    setCurrentPage(1);
  };

  const handleViewProduct = (product: Product) => {
    setSelectedProduct(product);
    setIsPanelOpen(true);
  };

  const handleSaveProduct = (updatedProduct: Product) => {
    setProducts(
      products.map((p) => (p.id === updatedProduct.id ? updatedProduct : p)),
    );
  };

  const handleDeleteProduct = (product: Product) => {
    if (window.confirm(`Bạn có chắc muốn xóa sản phẩm "${product.name}"?`)) {
      setProducts(products.filter((p) => p.id !== product.id));
    }
  };

  // Logic xử lý tìm kiếm lọc dữ liệu
  const filteredProducts = products.filter((product) => {
    if (
      filters.search &&
      !product.name.toLowerCase().includes(filters.search.toLowerCase())
    ) {
      return false;
    }
    if (filters.status !== "all" && product.status !== filters.status) {
      return false;
    }
    if (activeCategory !== "all") {
      const selectedCat = categories.find((c) => c.id === activeCategory);
      if (selectedCat && product.categoryName !== selectedCat.name) {
        return false;
      }
    }
    return true;
  });

  // Logic Phân trang dữ liệu
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  return (
    <div className="p-6 bg-[#0f172a] min-h-screen text-slate-100">
      <ProductsHeader
        totalProducts={filteredProducts.length}
        onAddProduct={() => alert("Chức năng thêm sản phẩm")}
      />

      <CategoryTabs
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={(catId) => {
          setActiveCategory(catId);
          setCurrentPage(1);
        }}
      />

      <ProductsFilters
        filters={filters}
        onFiltersChange={(f) => {
          setFilters(f);
          setCurrentPage(1);
        }}
        onClearFilters={handleClearFilters}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
      />

      {paginatedProducts.length > 0 ? (
        viewMode === "table" ? (
          <ProductsTable
            products={paginatedProducts}
            onViewProduct={handleViewProduct}
            onEditProduct={handleViewProduct}
            onDeleteProduct={handleDeleteProduct}
          />
        ) : (
          <ProductsGrid
            products={paginatedProducts}
            onViewProduct={handleViewProduct}
            onEditProduct={handleViewProduct}
            onDeleteProduct={handleDeleteProduct}
          />
        )
      ) : (
        <div className="text-center py-12 bg-[#1e293b] border border-slate-800 rounded-lg text-slate-400">
          Không tìm thấy sản phẩm nào phù hợp với bộ lọc hiện tại.
        </div>
      )}

      {/* Phân trang nội bộ tối giản bằng HTML/CSS thuần */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-6 bg-[#1e293b] border border-slate-800 rounded-lg px-4 py-3">
          <div className="text-sm text-slate-400">
            Hiển thị{" "}
            <span className="font-medium text-white">
              {paginatedProducts.length}
            </span>{" "}
            trên{" "}
            <span className="font-medium text-white">
              {filteredProducts.length}
            </span>{" "}
            sản phẩm
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 bg-slate-800 border border-slate-700 rounded text-slate-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-700 text-sm transition-colors"
            >
              Trang trước
            </button>
            <span className="text-sm text-slate-300 font-mono">
              {currentPage} / {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-3 py-1 bg-slate-800 border border-slate-700 rounded text-slate-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-700 text-sm transition-colors"
            >
              Trang sau
            </button>
          </div>
        </div>
      )}

      <ProductDetailsPanel
        product={selectedProduct}
        isOpen={isPanelOpen}
        onClose={() => setIsPanelOpen(false)}
        onSave={handleSaveProduct}
      />
    </div>
  );
}
