export default function UserNotRegisteredError() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-background">
      <div className="text-center p-8 max-w-md">
        <h1 className="text-2xl font-bold text-foreground mb-2">Acesso não autorizado</h1>
        <p className="text-muted-foreground">
          Seu usuário não está registrado neste sistema. 
          Entre em contato com o administrador.
        </p>
      </div>
    </div>
  );
}
