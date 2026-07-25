-- 0005_fix_administrators_rls.sql
-- Fix: Permite que administradores consigam "ler" seu próprio registro
-- Sem isso, a checagem "(auth.uid() IN (SELECT id FROM administrators))" 
-- falha silenciosamente, bloqueando updates e inserts em todas as outras tabelas.

CREATE POLICY "Admins can view their own profile" 
ON administrators 
FOR SELECT 
USING (auth.uid() = id);
