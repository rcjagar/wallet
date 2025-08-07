import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import makeStyles from '@mui/styles/makeStyles';
import { useRouter } from 'next/router';
import ChevronLeft from '@mui/icons-material/ChevronLeft';


import { PATH_NAMES, USER_TYPES } from "@constants/common";
import OnBoardLayout from "@components/layouts/OnBoardLayout";
import IconButton from "@mui/material/IconButton";
import grey from "@colors/grey";
import GenresList from "@components/list/GenresList";
import { GENERES } from "@constants/genres";
import GenresType from "@components/card/GenresType";

const useStyles = makeStyles({
  selected: {
    opacity: 0,
  }
});

export default function PickMusic() {
  const classes = useStyles();
  const [type, setType] = useState(null);
  const router = useRouter();

  return (
    <OnBoardLayout>
      <Box width="60.875rem" sx={{ backgroundSize: '100% 100%', backgroundImage: 'url(/images/on-board-blur.png)' }} margin="auto" display="flex" alignItems="center" flexDirection="column">
        <Box sx={{ display: 'flex', mt: '2.0625rem', pl: '6.4375rem', alignItems: 'center', justifyContent: 'flex-start', alignSelf: 'flex-start' }}>
          <IconButton sx={{ mr: '8.3125rem', height: 30, width: 30, background: grey[400] }}>
            <ChevronLeft sx={{ width: '1.875rem', height: '1.875rem', }} />
          </IconButton>
          <Typography sx={{ fontWeight: 600, fontSize: '1.875rem' }}>Choose type of Music you make</Typography>
        </Box>
        <Box flex={1} mt="5rem" display="flex" width="100%" justifyContent="space-around" flexWrap="wrap" overflow="hidden">
          {
            GENERES.map(({ Icon, name }) => 
              (
                <Box key={name} width="25%" display="flex" justifyContent="center" alignItems="center" p="2rem">
                  <GenresType Icon={Icon} label={name} key={name} bgColor={grey[400]} />
                </Box>
              )
            )
          }
        </Box>
        <Button onClick={() => router.push(PATH_NAMES.HOME)} variant="pink" sx={{ px: 3, my: '3.125rem', fontWeight: 600, fontSize: '1.125rem' }}>Save & Next</Button>
      </Box>
    </OnBoardLayout>
  );
}
