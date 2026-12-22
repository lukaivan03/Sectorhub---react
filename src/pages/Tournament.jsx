        <div className="stat-foot">
          <div className="stat-hd">
            <span>ტურნირის სტატისტიკა</span>
            <small>საშუალო მაჩვენებლები</small>
          </div>
          <div className="stat">
            <Stat a="საშუალო ქულა" b={`${f1(t2Mean)} / 60`} />
            <Stat a="ეფექტურობა" b={`${((t2Mean / 60) * 100).toFixed(1)}%`} />
            <Stat a="საშ. რაუნდში" b={f1(t2Mean / 4)} />
            {T2_ROUNDS.map((r, i) => (
              <Stat key={r[0]} a={r[0]} b={f1(avg(T2_TEAMS.map((t) => t.r[i])))} />
            ))}
          </div>
        </div>
