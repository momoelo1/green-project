const contacts = [
  {
    name: "Marco Rossi",
    role: "Responsabile Vendite",
    email: "m.rossi@greensolutions.it",
    phone: "+39 02 1234 5678",
    location: "Milano, Italia",
  },
  {
    name: "Laura Bianchi",
    role: "Supporto Tecnico",
    email: "l.bianchi@greensolutions.it",
    phone: "+39 02 8765 4321",
    location: "Roma, Italia",
  },
  {
    name: "Antonio Verde",
    role: "Account Manager",
    email: "a.verde@greensolutions.it",
    phone: "+39 02 5555 9900",
    location: "Torino, Italia",
  },
];

const Contacts = () => {
  return (
    <div className="contactsSection">
      <h2 className="contactsTitle">Contattaci</h2>
      <div className="contactsGrid">
        {contacts.map((c) => (
          <div key={c.email} className="contactCard">
            <h3 className="contactName">{c.name}</h3>
            <p className="contactRole">{c.role}</p>
            <p className="contactDetail">
              <span className="contactLabel">Email </span>
              {c.email}
            </p>
            <p className="contactDetail">
              <span className="contactLabel">Tel </span>
              {c.phone}
            </p>
            <p className="contactDetail">
              <span className="contactLabel">Sede </span>
              {c.location}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Contacts;
