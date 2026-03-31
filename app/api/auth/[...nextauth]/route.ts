export const runtime = 'nodejs'  // ← ajoutez cette ligne en premier
import NextAuth from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'

const USERS = [
  {
    id:       '1',
    name:     'Ahmed Ould Brahim',
    email:    'ahmed@smartfarm.mr',
    password: 'password123',
    farm:     'Ferme Rosso',
  },
  {
    id:       '2',
    name:     'Fatima Mint Salem',
    email:    'fatima@smartfarm.mr',
    password: 'password123',
    farm:     'Ferme Boghé',
  },
]

const handler = NextAuth({
  secret: 'smartfarm_secret_mauritanie_2025',
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email:    { label: 'Email',    type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null

        const user = USERS.find(
          u => u.email    === credentials.email &&
               u.password === credentials.password
        )

        if (!user) return null

        return {
          id:    user.id,
          name:  user.name,
          email: user.email,
          farm:  user.farm,
        }
      },
    }),
  ],
  session: { strategy: 'jwt' },
  pages:   { signIn: '/login' },
  callbacks: {
    async jwt({ token, user }) {
      if (user) token.farm = (user as any).farm
      return token
    },
    async session({ session, token }) {
      if (session.user) (session.user as any).farm = token.farm
      return session
    },
  },
})

export { handler as GET, handler as POST }