import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Avatar,
  Container,
  Paper,
  Divider,
} from '@mui/material'
import {
  Dashboard as DashboardIcon,
  Person,
  Email,
  Security,
  ExitToApp,
} from '@mui/icons-material'
import { useAuth } from '../context/AuthContext'

const Dashboard = () => {
  const { user, logout } = useAuth()

  return (
    <Box
      sx={{
        minHeight: 'calc(100vh - 64px)',
        bgcolor: 'background.default',
        py: 4,
      }}
    >
      <Container maxWidth="md">
        {/* Welcome Card */}
        <Card
          elevation={0}
          sx={{
            mb: 3,
            borderRadius: 3,
            overflow: 'hidden',
          }}
        >
          <Box
            sx={{
              background: 'linear-gradient(135deg, #5C6BC0 0%, #7986CB 50%, #EC407A 100%)',
              p: 4,
              color: 'white',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
              <Avatar
                sx={{
                  width: 80,
                  height: 80,
                  bgcolor: 'rgba(255, 255, 255, 0.2)',
                  border: '3px solid rgba(255, 255, 255, 0.5)',
                }}
              >
                <Person sx={{ fontSize: 48 }} />
              </Avatar>
              <Box>
                <Typography variant="h4" fontWeight={700} gutterBottom>
                  Welcome back!
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Email sx={{ fontSize: 20, opacity: 0.9 }} />
                  <Typography variant="body1" sx={{ opacity: 0.95 }}>
                    {user?.email || 'user@example.com'}
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>
          <CardContent sx={{ p: 3 }}>
            <Typography variant="body1" color="text.secondary">
              You are successfully logged in to your dashboard. Your session is secure and your
              authentication tokens are being managed automatically.
            </Typography>
          </CardContent>
        </Card>

        {/* Info Cards */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3, mb: 3 }}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 3,
              border: '1px solid',
              borderColor: 'divider',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: 2,
                  bgcolor: 'primary.light',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <DashboardIcon sx={{ color: 'primary.main' }} />
              </Box>
              <Typography variant="h6" fontWeight={600}>
                Dashboard
              </Typography>
            </Box>
            <Typography variant="body2" color="text.secondary">
              This is your protected dashboard area. Only authenticated users can access this page.
            </Typography>
          </Paper>

          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 3,
              border: '1px solid',
              borderColor: 'divider',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: 2,
                  bgcolor: 'secondary.light',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Security sx={{ color: 'secondary.main' }} />
              </Box>
              <Typography variant="h6" fontWeight={600}>
                Security
              </Typography>
            </Box>
            <Typography variant="body2" color="text.secondary">
              Your session uses JWT tokens with automatic refresh to keep you securely logged in.
            </Typography>
          </Paper>
        </Box>

        {/* Logout Section */}
        <Card
          elevation={0}
          sx={{
            borderRadius: 3,
            border: '1px solid',
            borderColor: 'divider',
          }}
        >
          <CardContent sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
              <Box>
                <Typography variant="h6" fontWeight={600} gutterBottom>
                  Session Management
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Click the button below to securely log out and clear your session.
                </Typography>
              </Box>
              <Button
                variant="contained"
                color="error"
                startIcon={<ExitToApp />}
                onClick={logout}
                sx={{
                  px: 3,
                  py: 1.5,
                }}
              >
                Logout
              </Button>
            </Box>
          </CardContent>
        </Card>
      </Container>
    </Box>
  )
}

export default Dashboard
