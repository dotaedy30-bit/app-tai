import { FileText } from 'lucide-react'

export function Terms() {
  return (
    <div className="legal">
      <div className="row" style={{ gap: 10, marginBottom: 16 }}>
        <span className="list-item__icon">
          <FileText size={17} />
        </span>
        <p style={{ fontSize: 16, fontWeight: 600 }}>Termos de uso</p>
      </div>
      <p>
        Ao utilizar o aplicativo do Tai Montessi Estúdio, você concorda com os termos descritos abaixo.
      </p>
      <h3>1. Agendamentos</h3>
      <p>
        Os horários disponíveis refletem a agenda do estúdio. Em caso de imprevisto, o estúdio poderá
        entrar em contato para remarcar. Recomendamos confirmar o horário pelo WhatsApp.
      </p>
      <h3>2. Cancelamentos</h3>
      <p>
        Cancelamentos podem ser feitos pelo próprio aplicativo. Para maior flexibilidade, avise com
        antecedência para que o horário possa ser oferecido a outra cliente.
      </p>
      <h3>3. Preços e promoções</h3>
      <p>
        Os valores apresentados podem ser atualizados sem aviso prévio. As promoções valem enquanto durar
        o estoque de horários indicado.
      </p>
      <h3>4. Responsabilidades</h3>
      <p>
        Os resultados dos procedimentos variam de pessoa para pessoa. Siga sempre as orientações de
        manutenção indicadas pela profissional.
      </p>
      <h3>5. Alterações</h3>
      <p>
        Estes termos podem ser atualizados a qualquer momento. O uso contínuo do aplicativo implica
        aceitação das novas versões.
      </p>
    </div>
  )
}
