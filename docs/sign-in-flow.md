sequenceDiagram
  participant Page as SignIn.js
  participant Route as authRoutes.js
  participant Ctrl as loginUser (auth.js)
  participant DB as MySQL
  participant Home as HomePage

  Page->>Route: POST /auth/login { email, password }
  Route->>Ctrl: router.post('/login', loginUser)

  alt missing email or password
    Ctrl-->>Page: 422 { error }
  else email and password sent
    Ctrl->>DB: User.findAll({ where: { email } })
    DB-->>Ctrl: [user] or []

    alt no user found
      Ctrl-->>Page: 401 { error: 'Unauthorized' }
    else user found
      Ctrl->>Ctrl: bcrypt.compare(password, user.password)

      alt wrong password
        Ctrl-->>Page: 401 { error: 'Unauthorized' }
      else password matches
        Ctrl->>Ctrl: jwt.sign({ id: user.id }, SECRET)
        Ctrl-->>Page: 200 { token, loggedIn, user }
        Page->>Page: save token + user to localStorage, setAuth
        Page->>Home: navigate('/')
      end
    end
  end

  Note over Ctrl: Any unexpected error (like the database being down) goes to catch → 500