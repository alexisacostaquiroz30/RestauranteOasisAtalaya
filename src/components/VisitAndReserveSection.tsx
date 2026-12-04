import { FormEvent, useState } from 'react';
import { CheckCircle2, Clock, Car, MapPin, Trees, Users } from 'lucide-react';

type ZonePreference = 'Patio / Terraza exterior' | 'Comedor interior' | 'Zona de bar';
type VisitType = 'Comida o cena' | 'Evento especial';

interface FormErrors {
  name?: string;
  contact?: string;
  date?: string;
}

export function VisitAndReserveSection() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [date, setDate] = useState('2026-12-05');
  const [time, setTime] = useState('21:00');
  const [guests, setGuests] = useState('4');
  const [zone, setZone] = useState<ZonePreference>('Patio / Terraza exterior');
  const [visitType, setVisitType] = useState<VisitType>('Comida o cena');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Introduce tu nombre para anotar la mesa.';
    }
    const cleanContact = contact.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanContact);
    const isPhone = /^[+\d\s()-]{7,18}$/.test(cleanContact);
    if (!cleanContact || (!isEmail && !isPhone)) {
      nextErrors.contact = 'Indica un teléfono válido o correo electrónico.';
    }
    if (!date) {
      nextErrors.date = 'Selecciona una fecha para tu visita.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  return (
    <section id="visitanos" className="py-12 sm:py-16 border-t border-[#E5DDD1]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Practical Information */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#137A73] mb-2">
                04. Horarios, ubicación y eventos
              </p>
              <h2
                className="font-display text-2xl sm:text-4xl font-semibold text-[#0B2B1C] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Ven cuando te apetezca o reserva tu mesa al fresquito
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#35463B] leading-relaxed">
                La reserva no es obligatoria para venir a tapear en la barra o cenar entre semana,
                pero si vienes en grupo o planeas un evento especial en el patio exterior, te
                guardamos tu espacio.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E5DDD1] bg-white divide-y divide-[#EFE9DF]">
              <div className="p-5 flex items-start gap-4">
                <Car className="w-5 h-5 text-[#C8460B] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-semibold text-[#0B2B1C]">
                    Aparcamiento gratuito en la puerta
                  </h3>
                  <p className="text-sm text-[#4E5D53] mt-0.5">
                    Amplia explanada con muchas plazas libres para llegar sin dar vueltas.
                  </p>
                </div>
              </div>

              <div className="p-5 flex items-start gap-4">
                <Trees className="w-5 h-5 text-[#137A73] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-semibold text-[#0B2B1C]">
                    En plena naturaleza y ruido bajo
                  </h3>
                  <p className="text-sm text-[#4E5D53] mt-0.5">
                    Ambiente tranquilo donde conversar cómodamente, ideal para familias con niños.
                  </p>
                </div>
              </div>

              <div className="p-5 flex items-start gap-4">
                <Clock className="w-5 h-5 text-[#C8460B] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-semibold text-[#0B2B1C]">
                    Horarios de servicio
                  </h3>
                  <p className="text-sm text-[#4E5D53] mt-0.5 tabular-nums">
                    Martes a domingo · Almuerzos 12:30 – 16:30 · Cenas al fresquito 20:00 – 00:00
                  </p>
                </div>
              </div>

              <div className="p-5 flex items-start gap-4">
                <Users className="w-5 h-5 text-[#137A73] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-semibold text-[#0B2B1C]">
                    Tres zonas y eventos especiales
                  </h3>
                  <p className="text-sm text-[#4E5D53] mt-0.5">
                    Comedor interior climatizado, zona de bar para tapeo ágil y patio/terraza
                    exterior.
                  </p>
                </div>
              </div>

              <div className="p-5 flex items-start gap-4">
                <MapPin className="w-5 h-5 text-[#C8460B] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-semibold text-[#0B2B1C]">
                    Restaurante Oasis Atalaya
                  </h3>
                  <p className="text-sm text-[#4E5D53] mt-0.5">
                    Parrilla &amp; Tapas con acento andaluz · Gasto medio 10–20 € (1–10 € en barra).
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Reservation & Event Inquiry Form */}
          <div className="lg:col-span-7 rounded-2xl border border-[#E5DDD1] bg-white p-6 sm:p-8 lg:p-10">
            {submitted ? (
              <div className="py-6 space-y-5">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#E7F3F2] text-[#137A73]">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B2B1C]">
                    Solicitud registrada para {name}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-[#35463B] leading-relaxed">
                    Hemos anotado tu preferencia para{' '}
                    <span className="font-semibold text-[#0B2B1C]">{guests} personas</span> el{' '}
                    <span className="font-semibold text-[#0B2B1C] tabular-nums">{date}</span> a las{' '}
                    <span className="font-semibold text-[#0B2B1C] tabular-nums">{time}</span> en{' '}
                    <span className="font-semibold text-[#0B2B1C]">{zone}</span> ({visitType}).
                  </p>
                </div>

                <div className="rounded-xl bg-[#FAF6F0] border border-[#E5DDD1] p-4 text-sm text-[#35463B] space-y-1">
                  <p>
                    <span className="font-semibold text-[#0B2B1C]">Contacto:</span> {contact}
                  </p>
                  {notes.trim() && (
                    <p>
                      <span className="font-semibold text-[#0B2B1C]">Notas:</span> {notes}
                    </p>
                  )}
                  <p className="text-xs text-[#4E5D53] pt-1">
                    Recuerda que dispones de aparcamiento gratuito justo en la puerta.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setNotes('');
                  }}
                  className="px-5 py-2.5 text-sm font-semibold text-[#0B2B1C] bg-[#F2ECE3] hover:bg-[#E7DFD2] rounded-lg transition-colors"
                >
                  Modificar o hacer otra solicitud
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#0B2B1C]">
                    Reservar mesa o consultar evento
                  </h3>
                  <p className="text-sm text-[#4E5D53] mt-1">
                    Elige tu zona favorita — terraza al fresquito, comedor o barra — y dinos
                    cuándo vienes.
                  </p>
                </div>

                {/* Visit Type Segmented Control */}
                <div>
                  <span className="block text-xs font-semibold text-[#35463B] mb-2">
                    Tipo de visita
                  </span>
                  <div className="grid grid-cols-2 gap-2 p-1 bg-[#F2ECE3] rounded-xl border border-[#E5DDD1]">
                    {(['Comida o cena', 'Evento especial'] as VisitType[]).map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setVisitType(type)}
                        className={`py-2 px-3 text-sm font-medium rounded-lg transition-colors ${
                          visitType === type
                            ? 'bg-[#0B2B1C] text-[#FAF6F0] shadow-xs'
                            : 'text-[#4E5D53] hover:text-[#0B2B1C]'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="res-name"
                      className="block text-xs font-semibold text-[#35463B] mb-1.5"
                    >
                      Nombre y apellidos
                    </label>
                    <input
                      id="res-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Ej. Laura García"
                      className="w-full px-3.5 py-2.5 text-sm text-[#0B2B1C] bg-[#FAF6F0] border border-[#D8CFC2] rounded-lg focus:outline-none focus:border-[#0B2B1C] focus:bg-white transition-colors"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs font-medium text-[#B32D16]">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="res-contact"
                      className="block text-xs font-semibold text-[#35463B] mb-1.5"
                    >
                      Teléfono o correo electrónico
                    </label>
                    <input
                      id="res-contact"
                      type="text"
                      value={contact}
                      onChange={(e) => {
                        setContact(e.target.value);
                        if (errors.contact) setErrors((prev) => ({ ...prev, contact: undefined }));
                      }}
                      placeholder="Ej. 612 345 678"
                      className="w-full px-3.5 py-2.5 text-sm text-[#0B2B1C] bg-[#FAF6F0] border border-[#D8CFC2] rounded-lg focus:outline-none focus:border-[#0B2B1C] focus:bg-white transition-colors"
                    />
                    {errors.contact && (
                      <p className="mt-1 text-xs font-medium text-[#B32D16]">{errors.contact}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label
                      htmlFor="res-date"
                      className="block text-xs font-semibold text-[#35463B] mb-1.5"
                    >
                      Fecha
                    </label>
                    <input
                      id="res-date"
                      type="date"
                      value={date}
                      onChange={(e) => {
                        setDate(e.target.value);
                        if (errors.date) setErrors((prev) => ({ ...prev, date: undefined }));
                      }}
                      className="w-full px-3.5 py-2.5 text-sm text-[#0B2B1C] bg-[#FAF6F0] border border-[#D8CFC2] rounded-lg tabular-nums focus:outline-none focus:border-[#0B2B1C] focus:bg-white transition-colors"
                    />
                    {errors.date && (
                      <p className="mt-1 text-xs font-medium text-[#B32D16]">{errors.date}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="res-time"
                      className="block text-xs font-semibold text-[#35463B] mb-1.5"
                    >
                      Hora aproximada
                    </label>
                    <select
                      id="res-time"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-[#0B2B1C] bg-[#FAF6F0] border border-[#D8CFC2] rounded-lg tabular-nums focus:outline-none focus:border-[#0B2B1C] focus:bg-white transition-colors"
                    >
                      <option value="13:30">13:30 (Almuerzo)</option>
                      <option value="14:30">14:30 (Almuerzo)</option>
                      <option value="20:30">20:30 (Cena al fresquito)</option>
                      <option value="21:00">21:00 (Cena al fresquito)</option>
                      <option value="21:45">21:45 (Cena al fresquito)</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="res-guests"
                      className="block text-xs font-semibold text-[#35463B] mb-1.5"
                    >
                      Personas
                    </label>
                    <select
                      id="res-guests"
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-[#0B2B1C] bg-[#FAF6F0] border border-[#D8CFC2] rounded-lg tabular-nums focus:outline-none focus:border-[#0B2B1C] focus:bg-white transition-colors"
                    >
                      <option value="2">2 personas</option>
                      <option value="4">4 personas</option>
                      <option value="6">6 personas</option>
                      <option value="8">8 personas</option>
                      <option value="10+">10 o más (Grupo / Evento)</option>
                    </select>
                  </div>
                </div>

                {/* Zone Preference */}
                <div>
                  <span className="block text-xs font-semibold text-[#35463B] mb-2">
                    Zona preferida
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {(
                      [
                        'Patio / Terraza exterior',
                        'Comedor interior',
                        'Zona de bar',
                      ] as ZonePreference[]
                    ).map((z) => (
                      <button
                        key={z}
                        type="button"
                        onClick={() => setZone(z)}
                        className={`px-3 py-2.5 text-xs sm:text-sm font-medium rounded-lg border transition-colors text-center ${
                          zone === z
                            ? 'bg-[#0B2B1C] text-[#FAF6F0] border-[#0B2B1C]'
                            : 'bg-[#FAF6F0] text-[#35463B] border-[#D8CFC2] hover:border-[#0B2B1C]'
                        }`}
                      >
                        {z}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="res-notes"
                    className="block text-xs font-semibold text-[#35463B] mb-1.5"
                  >
                    Comentarios (niños, alergias, fuera de carta o detalles del evento)
                  </label>
                  <textarea
                    id="res-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ej. Venimos con dos niños (trona), nos gustaría mesa tranquila al fresquito."
                    className="w-full px-3.5 py-2.5 text-sm text-[#0B2B1C] bg-[#FAF6F0] border border-[#D8CFC2] rounded-lg focus:outline-none focus:border-[#0B2B1C] focus:bg-white transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 py-3 text-sm sm:text-base font-semibold text-white bg-[#C8460B] hover:bg-[#A93907] rounded-lg transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8460B]"
                >
                  Confirmar solicitud de mesa
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
