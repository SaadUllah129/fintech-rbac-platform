mkdir -p db-init
cat << 'EOF' > db-init/init.sql
CREATE SCHEMA IF NOT EXISTS usermanagement;
EOF

