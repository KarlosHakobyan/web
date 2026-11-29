
import './orbit.css'

interface Skill {
  name: string
  iconUrl: string
}

const skills: Skill[] = [
  {
    name: 'C#',
    iconUrl: 'https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/png/csharp.png',
  },
  {
    name: '.NET Core',
    iconUrl: 'https://cdn.simpleicons.org/dotnet/512BD4',
  },
  {
    name: 'ASP.NET Core',
    iconUrl: 'https://nextbigtechnology.com/wp-content/uploads/2018/12/asp-net-logo.png',
  },
  {
    name: 'MSSQL',
    iconUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Microsoft_SQL_Server_2025_icon.svg/3840px-Microsoft_SQL_Server_2025_icon.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail',
  },

  {
    name: 'REST API',
    iconUrl: 'https://img.icons8.com/?size=100&id=36iGMeQeI3hC&format=png&color=000000',
  },

  {
    name: 'React',
    iconUrl: 'https://cdn.simpleicons.org/react/61DAFB',
  },
  {
    name: 'TypeScript',
    iconUrl: 'https://cdn.simpleicons.org/typescript/3178C6',
  },
  {
    name: 'JavaScript',
    iconUrl: 'https://cdn.simpleicons.org/javascript/F7DF1E',
  },
  {
    name: 'Web3',
    iconUrl: 'https://png.pngtree.com/png-vector/20250324/ourmid/pngtree-blockchain-web3-logo-vector-png-image_15850717.png',
  },
]

const OrbitSkills = () => {
  return (
    <div className="orbit-wrapper">
      {/* Inner decorative ring */}
      <div className="orbit-center-ring" />

      {/* Center profile */}
      <div className="orbit-center">
        <img
          src={`${import.meta.env.BASE_URL}images/me.png`}
          alt="Karlos"
          className="orbit-photo"
        />
      </div>

      {/* Rotating technology orbit */}
      <div className="orbit-ring">
        {skills.map((skill, index) => (
          <div
            key={skill.name}
            className={`orbit-item orbit-item-${index + 1}`}
          >
            <span className="orbit-icon">
              <img
                src={skill.iconUrl}
                alt=""
                aria-hidden="true"
                className="orbit-logo"
                loading="lazy"
                draggable={false}
              />
            </span>

            <span className="orbit-label">
              {skill.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default OrbitSkills
