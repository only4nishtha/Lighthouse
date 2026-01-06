import React from "react";
import { Popover, Typography } from "@mui/material";
import InfoIcon from "@mui/icons-material/Info";

export const AddressInfo = () => {
  const [addressInfo, setAddressInfo] = React.useState(null);
  const handlePopoverOpen = (event) => {
    setAddressInfo(event.currentTarget);
  };
  const handlePopoverClose = () => {
    setAddressInfo(null);
  };
  const open = Boolean(addressInfo);
  return (
    <div className="info-tag">
      <Typography
        aria-owns={open ? "mouse-over-popover" : undefined}
        aria-haspopup="true"
        onMouseEnter={handlePopoverOpen}
        onMouseLeave={handlePopoverClose}
      >
        <InfoIcon fontSize="small" color="primary" />
      </Typography>
      <Popover
        id="mouse-over-popover"
        sx={{
          pointerEvents: "none",
        }}
        open={open}
        anchorEl={addressInfo}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "left",
        }}
        onClose={handlePopoverClose}
        disableRestoreFocus
      >
        <Typography
          sx={{
            padding: `5px`,
            fontSize: 12,
            color: "#419df2",
            bgcolor: "#FFFAFB",
          }}
          variant="p"
          component="p"
        >
          Address Instructions
          <li>Please fill your full address</li>
        </Typography>
      </Popover>
    </div>
  );
};

export const StateInfo = () => {
  const [stateInfo, setStateInfo] = React.useState(null);
  const handlePopoverOpen = (event) => {
    setStateInfo(event.currentTarget);
  };
  const handlePopoverClose = () => {
    setStateInfo(null);
  };
  const open = Boolean(stateInfo);
  return (
    <div className="info-tag">
      <Typography
        aria-owns={open ? "mouse-over-popover" : undefined}
        aria-haspopup="true"
        onMouseEnter={handlePopoverOpen}
        onMouseLeave={handlePopoverClose}
      >
        <InfoIcon fontSize="small" color="primary" />
      </Typography>
      <Popover
        id="mouse-over-popover"
        sx={{
          pointerEvents: "none",
        }}
        open={open}
        anchorEl={stateInfo}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "left",
        }}
        onClose={handlePopoverClose}
        disableRestoreFocus
      >
        <Typography
          sx={{
            padding: `5px`,
            fontSize: 12,
            color: "#419df2",
            bgcolor: "#FFFAFB",
          }}
          variant="p"
          component="p"
        >
          State Instructions
          <li>Please fill your State</li>
        </Typography>
      </Popover>
    </div>
  );
};