-- 14. Create a SQL script or secure administrative endpoint to create a MySQL user named store_manager and grant the 
-- following permissions on all tables:

-- Create user
CREATE USER 'store_manager'@'localhost'
IDENTIFIED BY 'StrongPassword123!';

-- Grant permissions
GRANT SELECT, INSERT, UPDATE
ON retailstore_db.*
TO 'store_manager'@'localhost';

-- 15. Revoke the UPDATE permission from “store_manager”.
REVOKE UPDATE
ON retailstore_db.*
FROM 'store_manager'@'localhost';

-- 16. Grant DELETE permission to “store_manager” only on the Sales table. 
GRANT DELETE
ON retailstore_db.Sales
TO 'store_manager'@'localhost';