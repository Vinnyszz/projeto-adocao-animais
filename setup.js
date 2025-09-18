const { execSync } = require('child_process');
const fs = require('fs');

console.log('🚀 Configurando o projeto ConectPet...');

// Criar diretórios se não existirem
const directories = ['controllers', 'routes', 'views/partials', 'prisma'];
directories.forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    console.log(`✅ Diretório ${dir} criado`);
  }
});

// Instalar dependências
console.log('📦 Instalando dependências...');
try {
  execSync('npm install', { stdio: 'inherit' });
  console.log('✅ Dependências instaladas com sucesso');
} catch (error) {
  console.error('❌ Erro ao instalar dependências:', error.message);
}

// Configurar Prisma
// console.log('🔧 Configurando o banco de dados...');
// try {
//   execSync('npx prisma generate', { stdio: 'inherit' });
//   console.log('✅ Prisma configurado com sucesso');
// } catch (error) {
//   console.error('❌ Erro ao configurar o Prisma:', error.message);
// }

// console.log('✨ Configuração concluída!');
// console.log('👉 Execute "npm run dev" para iniciar o servidor');