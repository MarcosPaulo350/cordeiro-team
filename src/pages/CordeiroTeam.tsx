import * as React from "react";
import {
  AppBar, Toolbar, Container, Box, Typography, Stack, Button, IconButton,
  Grid, Card, CardContent, Paper, Divider, Chip, Avatar
} from "@mui/material";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import InstagramIcon from "@mui/icons-material/Instagram";
import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
import QueryBuilderIcon from "@mui/icons-material/QueryBuilder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const BRAND = "Cordeiro Team 🦅";
const TRAINER_NAME = "Jaziel Cordeiro";
const TRAINER_TAGS = ["Treinador Jaziel", "@jaazielcordeiro_"];

const PHONE_DIGITS = "5592XXXXXXXX"; // DDI+DDD+número
const INSTAGRAM_HANDLE = "jaazielcordeiro_";
const MSG = encodeURIComponent("Fala, Jaziel! Vim do site do Cordeiro Team 🦅. Quero saber mais sobre sua consultoria.");
const WHATS = `https://wa.me/${PHONE_DIGITS}?text=${MSG}`;
const INSTA = `https://instagram.com/${INSTAGRAM_HANDLE}`;

// Faixa inclinada (separador)
const AngleSep: React.FC<{ flip?: boolean }> = ({ flip }) => (
  <Box
    sx={{
      height: 48,
      background: "linear-gradient(90deg, rgba(0,194,168,.18), rgba(0,194,168,0))",
      transform: flip ? "skewY(-2deg)" : "skewY(2deg)",
    }}
  />
);

// Banda com textura leve
const Band: React.FC<{ children: React.ReactNode; dark?: boolean }> = ({ children, dark }) => (
  <Box
    sx={{
      py: { xs: 6, md: 8 },
      background: dark
        ? "linear-gradient(180deg, #0B0F13 0%, #0F1419 100%)"
        : "linear-gradient(180deg, #0F1419 0%, #0B0F13 100%)",
      borderTop: "1px solid rgba(255,255,255,.06)",
      borderBottom: "1px solid rgba(255,255,255,.06)",
      position: "relative",
    }}
  >
    <Container maxWidth="lg">{children}</Container>
  </Box>
);

const Kicker: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <Typography variant="overline" sx={{ color: "primary.main", letterSpacing: 1.2 }}>
    {children}
  </Typography>
);

const SectionTitle: React.FC<{ title: string; subtitle?: string }> = ({ title, subtitle }) => (
  <Box sx={{ textAlign: "center", mb: 5 }}>
    <Typography variant="h3" sx={{ fontWeight: 900 }}>{title}</Typography>
    {subtitle && (
      <Typography sx={{ mt: 1, color: "text.secondary", maxWidth: 820, mx: "auto" }}>
        {subtitle}
      </Typography>
    )}
  </Box>
);

export default function CordeiroTeam() {
  return (
    <Box>
      {/* HEADER */}
      <AppBar
        position="sticky"
        color="transparent"
        elevation={0}
        sx={{
          borderBottom: "1px solid rgba(255,255,255,.06)",
          backdropFilter: "saturate(180%) blur(8px)",
        }}
      >
        <Toolbar sx={{ gap: 2 }}>
          <Avatar sx={{ bgcolor: "primary.main", color: "#021411", fontWeight: 900 }}>🦅</Avatar>
          <Typography sx={{ flexGrow: 1, fontWeight: 900 }}>{BRAND}</Typography>
          <Stack direction="row" spacing={1}>
            <Button href={WHATS} target="_blank" variant="contained" color="secondary" startIcon={<WhatsAppIcon />}>
              WhatsApp
            </Button>
            <Button href={INSTA} target="_blank" variant="outlined" startIcon={<InstagramIcon />}>
              Instagram
            </Button>
          </Stack>
        </Toolbar>
      </AppBar>

      {/* HERO (foto + moldura + CTA forte) */}
      <Box
        sx={{
          position: "relative",
          py: { xs: 10, md: 14 },
          backgroundImage:
            "linear-gradient(rgba(11,15,19,.55), rgba(11,15,19,.85)), url('https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1920&auto=format&fit=crop')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          overflow: "hidden",
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={7}>
              <Kicker>Consultoria Online & Presencial</Kicker>
              <Typography variant="h2" sx={{ fontWeight: 900, lineHeight: 1.05 }}>
                Resultados visíveis com método, disciplina e acompanhamento real.
              </Typography>
              <Typography sx={{ mt: 2, color: "text.secondary" }}>
                Emagrecimento e hipertrofia sem extremismos. Plano de treino, protocolo alimentar e feedbacks semanais com {TRAINER_NAME}.
              </Typography>

              <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mt: 3 }}>
                <Button size="large" variant="contained" color="secondary" startIcon={<WhatsAppIcon />} href={WHATS} target="_blank">
                  Começar pelo WhatsApp
                </Button>
                <Button size="large" variant="outlined" startIcon={<InstagramIcon />} href={INSTA} target="_blank">
                  Ver resultados no Instagram
                </Button>
              </Stack>

              <Stack direction="row" spacing={3} sx={{ mt: 4 }} divider={<Divider flexItem light />}>
                <Stack><Typography variant="h4" fontWeight={900}>+10</Typography><Typography variant="body2">anos de experiência</Typography></Stack>
                <Stack><Typography variant="h4" fontWeight={900}>450+</Typography><Typography variant="body2">alunos transformados</Typography></Stack>
                <Stack><Typography variant="h4" fontWeight={900}>4.9★</Typography><Typography variant="body2">satisfação média</Typography></Stack>
              </Stack>
            </Grid>

            <Grid item xs={12} md={5}>
              <Paper
                elevation={10}
                sx={{
                  p: 3,
                  borderRadius: 3,
                  background:
                    "linear-gradient(180deg, rgba(16,22,27,.9), rgba(16,22,27,.95))",
                  border: "1px solid rgba(255,255,255,.06)",
                }}
              >
                <Typography variant="h6" fontWeight={900}>{TRAINER_NAME}</Typography>
                <Typography variant="body2" sx={{ color: "text.secondary" }}>{TRAINER_TAGS.join(" • ")}</Typography>

                <Stack spacing={1.2} sx={{ mt: 2 }}>
                  {[
                    "Avaliação inicial por formulário + fotos",
                    "Treino personalizado (casa ou academia)",
                    "Protocolo alimentar sem extremismo",
                    "Ajustes semanais + reavaliação mensal",
                    "Grupo/contato direto no WhatsApp",
                  ].map((t) => (
                    <Stack key={t} direction="row" spacing={1.5} alignItems="center">
                      <CheckCircleIcon color="primary" />
                      <Typography>{t}</Typography>
                    </Stack>
                  ))}
                </Stack>

                <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} sx={{ mt: 3 }}>
                  <Button fullWidth variant="contained" color="secondary" href={WHATS} target="_blank" startIcon={<WhatsAppIcon />}>
                    Falar agora
                  </Button>
                  <Button fullWidth variant="outlined" href={INSTA} target="_blank" startIcon={<InstagramIcon />}>
                    Instagram
                  </Button>
                </Stack>
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <AngleSep />

      {/* BENEFÍCIOS (cards limpos) */}
      <Band dark>
        <SectionTitle
          title="Por que o Cordeiro Team funciona?"
          subtitle="Metodologia direta, foco na saúde e métricas que importam."
        />
        <Grid container spacing={3}>
          {[
            { icon: <FavoriteIcon />, title: "Saúde primeiro", desc: "Treinos progressivos e seguros, adaptados ao seu histórico." },
            { icon: <QueryBuilderIcon />, title: "Cabe na rotina", desc: "Horários flexíveis e treinos para casa ou academia." },
            { icon: <FitnessCenterIcon />, title: "Foco no objetivo", desc: "Emagrecimento, hipertrofia e condicionamento com ajustes semanais." },
            { icon: <WorkspacePremiumIcon />, title: "Acompanhamento real", desc: "Contato direto + reavaliações mensais para manter a evolução." },
          ].map((c) => (
            <Grid item xs={12} sm={6} md={3} key={c.title}>
              <Card sx={{ height: "100%", border: "1px solid rgba(255,255,255,.08)" }} elevation={0}>
                <CardContent>
                  <IconButton color="primary" sx={{ mb: 1.5 }}>{c.icon}</IconButton>
                  <Typography variant="h6" fontWeight={900}>{c.title}</Typography>
                  <Typography sx={{ color: "text.secondary", mt: .5 }}>{c.desc}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Band>

      <AngleSep flip />

      {/* COMO FUNCIONA (4 passos com chips) */}
      <Band>
        <SectionTitle title="Como funciona na prática" />
        <Grid container spacing={3}>
          {[
            { step: "1. Avaliação", desc: "Formulário + fotos para entender histórico, limitações e objetivo." },
            { step: "2. Plano", desc: "Treino e protocolo alimentar alinhados à sua rotina — sem exageros." },
            { step: "3. Execução", desc: "Suporte no WhatsApp e ajustes semanais de volume e exercícios." },
            { step: "4. Reavaliação", desc: "Revisão mensal com metas realistas para o próximo ciclo." },
          ].map((s, i) => (
            <Grid key={i} item xs={12} md={3}>
              <Paper variant="outlined" sx={{ p: 3, height: "100%" }}>
                <Chip label={s.step} color="primary" variant="outlined" sx={{ mb: 1 }} />
                <Typography sx={{ color: "text.secondary" }}>{s.desc}</Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Band>

      <AngleSep />

      {/* PROVAS (antes/depois — troque por suas fotos) */}
      <Band dark>
        <SectionTitle title="Tenha resultados reais!" subtitle="Alguns exemplos de evolução (substitua pelas suas fotos)." />
        <Grid container spacing={2}>
          {[
            "https://images.unsplash.com/photo-1558611848-73f7eb4001a1?q=80&w=900&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1514996937319-344454492b37?q=80&w=900&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=900&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1571907480495-271ad6cf1c31?q=80&w=900&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1583454110551-21f2fa2f3cba?q=80&w=900&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=900&auto=format&fit=crop",
          ].map((src, i) => (
            <Grid item xs={6} md={4} key={i}>
              <Box sx={{
                borderRadius: 2,
                height: { xs: 180, md: 240 },
                backgroundImage: `url(${src})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                border: "1px solid rgba(255,255,255,.06)"
              }} />
            </Grid>
          ))}
        </Grid>

        <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mt: 4 }} justifyContent="center">
          <Button size="large" variant="contained" color="secondary" startIcon={<WhatsAppIcon />} href={WHATS} target="_blank">
            Chamar no WhatsApp
          </Button>
          <Button size="large" variant="outlined" startIcon={<InstagramIcon />} href={INSTA} target="_blank">
            Ver mais no Instagram
          </Button>
        </Stack>
      </Band>

      <AngleSep flip />

      {/* CTA FINAL */}
      <Band>
        <Grid container spacing={3} alignItems="center">
          <Grid item xs={12} md={8}>
            <Typography variant="h4" fontWeight={900}>Entre para o Cordeiro Team e descubra sua melhor versão.</Typography>
            <Typography sx={{ mt: .5, color: "text.secondary" }}>
              Clique e me chame. Em poucos minutos te retorno com as opções e já alinhamos o início.
            </Typography>
          </Grid>
          <Grid item xs={12} md={4}>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={1}>
              <Button fullWidth size="large" variant="contained" color="secondary" href={WHATS} target="_blank" startIcon={<WhatsAppIcon />}>
                WhatsApp
              </Button>
              <Button fullWidth size="large" variant="outlined" href={INSTA} target="_blank" startIcon={<InstagramIcon />}>
                Instagram
              </Button>
            </Stack>
          </Grid>
        </Grid>
      </Band>

      {/* FOOTER */}
      <Box sx={{ py: 4, textAlign: "center", color: "text.secondary" }}>
        <Stack spacing={1} alignItems="center">
          <Typography variant="body2">© {new Date().getFullYear()} Cordeiro Team — {TRAINER_NAME}</Typography>
          <Stack direction="row" spacing={1}>
            <IconButton href={WHATS} target="_blank" color="secondary"><WhatsAppIcon /></IconButton>
            <IconButton href={INSTA} target="_blank" color="primary"><InstagramIcon /></IconButton>
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
}
