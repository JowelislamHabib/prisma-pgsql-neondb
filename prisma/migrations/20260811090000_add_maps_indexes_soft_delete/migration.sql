-- RenameTable
ALTER TABLE "User" RENAME TO "users";

-- RenameColumn
ALTER TABLE "users" RENAME COLUMN "createdAt" TO "created_at";
ALTER TABLE "users" RENAME COLUMN "updatedAt" TO "updated_at";

-- RenamePrimaryKey
ALTER TABLE "users" RENAME CONSTRAINT "User_pkey" TO "users_pkey";

-- RenameIndex
ALTER INDEX "User_email_key" RENAME TO "users_email_key";

-- AlterTable
ALTER TABLE "users" ADD COLUMN "is_deleted" BOOLEAN NOT NULL DEFAULT false;

-- RenameTable
ALTER TABLE "Category" RENAME TO "categories";

-- RenameColumn
ALTER TABLE "categories" RENAME COLUMN "createdAt" TO "created_at";
ALTER TABLE "categories" RENAME COLUMN "updatedAt" TO "updated_at";

-- RenamePrimaryKey
ALTER TABLE "categories" RENAME CONSTRAINT "Category_pkey" TO "categories_pkey";

-- RenameIndex
ALTER INDEX "Category_name_key" RENAME TO "categories_name_key";

-- AlterTable
ALTER TABLE "categories" ADD COLUMN "is_deleted" BOOLEAN NOT NULL DEFAULT false;

-- RenameTable
ALTER TABLE "Product" RENAME TO "products";

-- RenameColumn
ALTER TABLE "products" RENAME COLUMN "categoryId" TO "category_id";
ALTER TABLE "products" RENAME COLUMN "createdAt" TO "created_at";
ALTER TABLE "products" RENAME COLUMN "updatedAt" TO "updated_at";

-- RenamePrimaryKey
ALTER TABLE "products" RENAME CONSTRAINT "Product_pkey" TO "products_pkey";

-- AlterTable
ALTER TABLE "products" ADD COLUMN "is_deleted" BOOLEAN NOT NULL DEFAULT false;

-- RenameTable
ALTER TABLE "Order" RENAME TO "orders";

-- RenameColumn
ALTER TABLE "orders" RENAME COLUMN "userId" TO "user_id";
ALTER TABLE "orders" RENAME COLUMN "totalPrice" TO "total_price";
ALTER TABLE "orders" RENAME COLUMN "createdAt" TO "created_at";
ALTER TABLE "orders" RENAME COLUMN "updatedAt" TO "updated_at";

-- RenamePrimaryKey
ALTER TABLE "orders" RENAME CONSTRAINT "Order_pkey" TO "orders_pkey";

-- AlterTable
ALTER TABLE "orders" ADD COLUMN "is_deleted" BOOLEAN NOT NULL DEFAULT false;

-- RenameTable
ALTER TABLE "OrderItem" RENAME TO "order_items";

-- RenameColumn
ALTER TABLE "order_items" RENAME COLUMN "orderId" TO "order_id";
ALTER TABLE "order_items" RENAME COLUMN "productId" TO "product_id";

-- RenamePrimaryKey
ALTER TABLE "order_items" RENAME CONSTRAINT "OrderItem_pkey" TO "order_items_pkey";

-- RenameIndex
ALTER INDEX "OrderItem_orderId_productId_key" RENAME TO "order_items_order_id_product_id_key";

-- AlterTable
ALTER TABLE "order_items" ADD COLUMN "is_deleted" BOOLEAN NOT NULL DEFAULT false;

-- RenameTable
ALTER TABLE "Review" RENAME TO "reviews";

-- RenameColumn
ALTER TABLE "reviews" RENAME COLUMN "productId" TO "product_id";
ALTER TABLE "reviews" RENAME COLUMN "userId" TO "user_id";
ALTER TABLE "reviews" RENAME COLUMN "createdAt" TO "created_at";
ALTER TABLE "reviews" RENAME COLUMN "updatedAt" TO "updated_at";

-- RenamePrimaryKey
ALTER TABLE "reviews" RENAME CONSTRAINT "Review_pkey" TO "reviews_pkey";

-- RenameIndex
ALTER INDEX "Review_productId_userId_key" RENAME TO "reviews_product_id_user_id_key";

-- AlterTable
ALTER TABLE "reviews" ADD COLUMN "is_deleted" BOOLEAN NOT NULL DEFAULT false;

-- RenameForeignKey
ALTER TABLE "orders" RENAME CONSTRAINT "Order_userId_fkey" TO "orders_user_id_fkey";
ALTER TABLE "order_items" RENAME CONSTRAINT "OrderItem_orderId_fkey" TO "order_items_order_id_fkey";
ALTER TABLE "order_items" RENAME CONSTRAINT "OrderItem_productId_fkey" TO "order_items_product_id_fkey";
ALTER TABLE "products" RENAME CONSTRAINT "Product_categoryId_fkey" TO "products_category_id_fkey";
ALTER TABLE "reviews" RENAME CONSTRAINT "Review_productId_fkey" TO "reviews_product_id_fkey";
ALTER TABLE "reviews" RENAME CONSTRAINT "Review_userId_fkey" TO "reviews_user_id_fkey";

-- CreateIndex
CREATE INDEX "categories_name_idx" ON "categories"("name");
CREATE INDEX "categories_is_deleted_idx" ON "categories"("is_deleted");
CREATE INDEX "orders_user_id_idx" ON "orders"("user_id");
CREATE INDEX "orders_status_idx" ON "orders"("status");
CREATE INDEX "orders_is_deleted_idx" ON "orders"("is_deleted");
CREATE INDEX "order_items_product_id_idx" ON "order_items"("product_id");
CREATE INDEX "order_items_is_deleted_idx" ON "order_items"("is_deleted");
CREATE INDEX "products_category_id_idx" ON "products"("category_id");
CREATE INDEX "products_is_deleted_idx" ON "products"("is_deleted");
CREATE INDEX "reviews_user_id_idx" ON "reviews"("user_id");
CREATE INDEX "reviews_is_deleted_idx" ON "reviews"("is_deleted");
CREATE INDEX "users_role_idx" ON "users"("role");
CREATE INDEX "users_status_idx" ON "users"("status");
CREATE INDEX "users_is_deleted_idx" ON "users"("is_deleted");
