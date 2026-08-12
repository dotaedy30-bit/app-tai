import { Shield } from 'lucide-react'

export function Privacy() {
  return (
    <div className="legal">
      <div className="row" style={{ gap: 10, marginBottom: 16 }}>
        <span className="list-item__icon">
          <Shield size={17} />
        </span>
        <p style={{ fontSize: 16, fontWeight: 600 }}>Política de privacidade</p>
      </div>
      <p>
        O Tai Montessi Estúdio valoriza a privacidade das suas clientes. Esta política explica como os dados
        informados no aplicativo são tratados.
      </p>
      <h3>1. Dados coletados</h3>
      <p>
        Coletamos apenas os dados necessários para o atendimento: nome, telefone, WhatsApp, data de
        nascimento e e-mail. Informações de agendamento (serviço, data e horário) também são registradas
        para organização da agenda.
      </p>
      <h3>2. Uso dos dados</h3>
      <p>
        Seus dados são utilizados exclusivamente para agendamento, comunicação sobre seus horários e
        melhoria do atendimento. Nunca vendemos ou compartilhamos seus dados com terceiros.
      </p>
      <h3>3. Armazenamento</h3>
      <p>
        Nesta versão, seus dados ficam salvos apenas no seu dispositivo. Quando a conta online estiver
        disponível, os dados serão protegidos com criptografia e boas práticas de segurança.
      </p>
      <h3>4. Contato</h3>
      <p>
        Para dúvidas sobre esta política, fale conosco pelo WhatsApp (95) 98403-0069 ou pelo Instagram
        @tai_montessi_studio.
      </p>
    </div>
  )
}
