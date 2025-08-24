import {
  Box,
  Dialog,
  DialogContent,
  Typography,
  TextField,
  IconButton,
  Avatar,
  Button,
  Checkbox,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  ListItemSecondaryAction,
} from "@mui/material";
import { Close } from "@mui/icons-material";
import { useState, useRef, useEffect, useMemo } from "react";
import { QuotaResponse } from "@/types/quota.types";
import LocalPhoneOutlinedIcon from "@mui/icons-material/LocalPhoneOutlined";
import SearchInput from "@/components/ui/SearchInput";

interface BlastModalProps {
  open: boolean;
  onClose: () => void;
  quotas: QuotaResponse[];
  singleRecipientMode?: boolean;
  recipientInfo?: {
    name: string;
    phone: string;
    company: string;
  };
}

interface RecipientChipProps {
  name: string;
  onRemove: () => void;
}

const RecipientChip = ({ name, onRemove }: RecipientChipProps) => (
  <Box
    sx={{
      display: "flex",
      alignItems: "center",
      gap: 1,
      backgroundColor: "#1C252D",
      borderRadius: "20px",
      padding: "4px 12px",
      margin: "4px",
    }}
  >
    <Avatar sx={{ width: 24, height: 24, fontSize: "12px" }}>
      {name.charAt(0)}
    </Avatar>
    <Typography variant="body2" sx={{ color: "text.primary" }}>
      {name}
    </Typography>
    <IconButton
      size="small"
      onClick={onRemove}
      sx={{ padding: 0.5, color: "text.secondary" }}
    >
      <Close fontSize="small" />
    </IconButton>
  </Box>
);

export const BlastModal = ({
  open,
  onClose,
  quotas,
  handleSendBlast,
  singleRecipientMode = false,
  recipientInfo,
}: BlastModalProps & {
  handleSendBlast: (
    selectedQuotas: QuotaResponse[],
    message: string,
    attachments: File[]
  ) => void;
}) => {
  const [sendToAll, setSendToAll] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [selectedQuotas, setSelectedQuotas] = useState<QuotaResponse[]>(
    singleRecipientMode && quotas.length > 0 ? [quotas[0]] : []
  );
  const [message, setMessage] = useState("");
  const [attachments, setAttachments] = useState<File[]>([]);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  const resetForm = () => {
    setSendToAll(false);
    setSearchQuery("");
    setSelectedQuotas([]);
    setMessage("");
    setAttachments([]);
    setIsSearchFocused(false);
  };

  const handleToggleSendToAll = () => {
    setSendToAll(!sendToAll);
    if (!sendToAll) {
      setSelectedQuotas(quotas);
    } else {
      setSelectedQuotas([]);
    }
  };

  const handleSelectQuota = (quota: QuotaResponse) => {
    if (selectedQuotas.find((q) => q._id === quota._id)) {
      setSelectedQuotas(selectedQuotas.filter((q) => q._id !== quota._id));
    } else {
      setSelectedQuotas([...selectedQuotas, quota]);
    }
  };

  const handleRemoveQuota = (quotaId: string) => {
    setSelectedQuotas(selectedQuotas.filter((q) => q._id !== quotaId));
    if (sendToAll) {
      setSendToAll(false);
    }
  };

  const handleSearch = (value: string) => {
    setSearchQuery(value);
  };

  const filteredQuotas = useMemo(
    () =>
      quotas.filter(
        (quota) =>
          quota.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          quota.companyName.toLowerCase().includes(searchQuery.toLowerCase())
      ),
    [quotas, searchQuery]
  );

  const handleClickOutside = (event: MouseEvent) => {
    if (
      searchContainerRef.current &&
      !searchContainerRef.current.contains(event.target as Node)
    ) {
      setIsSearchFocused(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const showQuotaList = isSearchFocused || searchQuery.length > 0;

  const handleSubmit = async () => {
    try {
      await handleSendBlast(selectedQuotas, message, attachments);
      resetForm();
      onClose();
    } catch (error) {
      console.error("Failed to send blast:", error);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          backgroundColor: "#0D1520",
          borderRadius: "16px",
          minHeight: "60vh",
          maxHeight: "90vh",
          margin: "16px",
        },
      }}
      sx={{
        "& .MuiBackdrop-root": {
          backgroundColor: "rgba(255, 255, 255, 0.05)",
          backdropFilter: "blur(4px)",
        },
      }}
    >
      <DialogContent sx={{ p: 0, overflow: "hidden" }}>
        <Box
          sx={{
            height: "100%",
            display: "flex",
            flexDirection: "column",
            p: 3,
          }}
        >
          {/* Header */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              mb: 3,
              flexShrink: 0,
            }}
          >
            <Typography variant="h5" sx={{ flex: 1, color: "text.primary" }}>
              {singleRecipientMode ? "Send Message" : "Send Blast"}
            </Typography>
            <IconButton
              onClick={onClose}
              sx={{
                color: "text.secondary",
                "&:hover": {
                  backgroundColor: "rgba(255, 255, 255, 0.05)",
                },
              }}
            >
              <Close />
            </IconButton>
          </Box>

          {/* Main Content - Scrollable */}
          <Box
            sx={{
              flex: 1,
              overflow: "auto",
              display: "flex",
              flexDirection: "column",
              gap: 3,
              pr: 1,
            }}
          >
            {/* Recipient Info for Single Mode */}
            {singleRecipientMode && recipientInfo && (
              <Box
                sx={{
                  backgroundColor: "#1C252D",
                  borderRadius: "8px",
                  p: 2,
                }}
              >
                <Box
                  sx={{ display: "flex", alignItems: "center", gap: 2, mb: 1 }}
                >
                  <Avatar sx={{ bgcolor: "#3F6DFF" }}>
                    {recipientInfo.name.charAt(0)}
                  </Avatar>
                  <Box>
                    <Typography variant="body1" sx={{ color: "text.primary" }}>
                      {recipientInfo.name}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ color: "text.secondary" }}
                    >
                      {recipientInfo.company}
                    </Typography>
                  </Box>
                </Box>
                <Typography
                  variant="body2"
                  sx={{
                    color: "text.secondary",
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                  }}
                >
                  <LocalPhoneOutlinedIcon sx={{ fontSize: 16 }} />
                  {recipientInfo.phone}
                </Typography>
              </Box>
            )}

            {/* Search and Selection UI - Only show if not in single recipient mode */}
            {!singleRecipientMode && (
              <>
                {/* Send Options */}
                <Box
                  sx={{
                    display: "flex",
                    gap: 4,
                    mb: 3,
                    alignItems: "center",
                    flexShrink: 0,
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Checkbox
                      checked={sendToAll}
                      onChange={handleToggleSendToAll}
                      sx={{
                        color: "text.secondary",
                        "&.Mui-checked": {
                          color: "#3F6DFF",
                        },
                      }}
                    />
                    <Typography variant="body1" sx={{ color: "text.primary" }}>
                      Send to all
                    </Typography>
                  </Box>

                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Checkbox
                      checked={!sendToAll}
                      onChange={() => setSendToAll(false)}
                      sx={{
                        color: "text.secondary",
                        "&.Mui-checked": {
                          color: "#3F6DFF",
                        },
                      }}
                    />
                    <Typography variant="body1" sx={{ color: "text.primary" }}>
                      Send to selected
                    </Typography>
                  </Box>
                </Box>

                <Box
                  ref={searchContainerRef}
                  sx={{ position: "relative", zIndex: 1 }}
                >
                  <SearchInput
                    placeholder="Search person"
                    value={searchQuery}
                    onChange={setSearchQuery}
                    onSearch={handleSearch}
                    debounceMs={500}
                    isLoading={isSearching}
                    className="w-full"
                  />

                  {showQuotaList && (
                    <Box
                      sx={{
                        position: "absolute",
                        top: "100%",
                        left: 0,
                        right: 0,
                        mt: 0.5,
                        maxHeight: "300px",
                        overflowY: "auto",
                        backgroundColor: "#121B24",
                        borderRadius: "8px",
                        border: "1px solid rgba(255, 255, 255, 0.1)",
                        boxShadow: "0 4px 20px rgba(0, 0, 0, 0.3)",
                        zIndex: 10,
                        "&::-webkit-scrollbar": {
                          width: "8px",
                        },
                        "&::-webkit-scrollbar-track": {
                          backgroundColor: "transparent",
                        },
                        "&::-webkit-scrollbar-thumb": {
                          backgroundColor: "rgba(255, 255, 255, 0.1)",
                          borderRadius: "4px",
                        },
                      }}
                    >
                      <List disablePadding>
                        {filteredQuotas.map((quota) => (
                          <ListItem
                            key={quota._id}
                            onClick={() => handleSelectQuota(quota)}
                            sx={{
                              borderBottom:
                                "1px solid rgba(255, 255, 255, 0.05)",
                              "&:last-child": {
                                borderBottom: "none",
                              },
                              cursor: "pointer",
                              transition: "background-color 0.2s",
                              "&:hover": {
                                backgroundColor: "rgba(255, 255, 255, 0.05)",
                              },
                            }}
                          >
                            <ListItemAvatar>
                              <Avatar sx={{ bgcolor: "#003DFE" }}>
                                {quota.fullName.charAt(0)}
                              </Avatar>
                            </ListItemAvatar>
                            <ListItemText
                              primary={
                                <Typography
                                  variant="body1"
                                  sx={{ color: "text.primary" }}
                                >
                                  {quota.fullName}
                                </Typography>
                              }
                              secondary={
                                <Typography
                                  variant="body2"
                                  sx={{ color: "text.secondary" }}
                                >
                                  {quota.companyName}
                                </Typography>
                              }
                            />
                            <ListItemSecondaryAction>
                              <Checkbox
                                checked={selectedQuotas.some(
                                  (q) => q._id === quota._id
                                )}
                                onChange={(e) => {
                                  e.stopPropagation();
                                  handleSelectQuota(quota);
                                }}
                                onClick={(e) => e.stopPropagation()}
                                sx={{
                                  color: "text.secondary",
                                  "&.Mui-checked": {
                                    color: "#003DFE",
                                  },
                                }}
                              />
                            </ListItemSecondaryAction>
                          </ListItem>
                        ))}
                      </List>
                    </Box>
                  )}
                </Box>

                {/* Selected Recipients */}
                {selectedQuotas.length > 0 && !singleRecipientMode && (
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                    {selectedQuotas.map((quota) => (
                      <RecipientChip
                        key={quota._id}
                        name={quota.fullName}
                        onRemove={() => handleRemoveQuota(quota._id)}
                      />
                    ))}
                  </Box>
                )}
              </>
            )}

            {/* Message Input */}
            <TextField
              fullWidth
              multiline
              rows={8}
              placeholder="Type your message here..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              sx={{
                "& .MuiOutlinedInput-root": {
                  backgroundColor: "#1C252D",
                  borderRadius: "8px",
                  "& fieldset": {
                    borderColor: "transparent",
                  },
                  "&:hover fieldset": {
                    borderColor: "rgba(255, 255, 255, 0.1)",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#3F6DFF",
                  },
                },
              }}
            />

            {/* File Attachments */}
            <Box>
              <input
                type="file"
                multiple
                onChange={(e) => {
                  if (e.target.files) {
                    setAttachments(Array.from(e.target.files));
                  }
                }}
                style={{ display: "none" }}
                id="file-input"
              />
              <label htmlFor="file-input">
                <Button
                  variant="outlined"
                  component="span"
                  sx={{
                    borderRadius: "8px",
                    borderColor: "rgba(255, 255, 255, 0.1)",
                    "&:hover": {
                      borderColor: "rgba(255, 255, 255, 0.2)",
                      backgroundColor: "rgba(255, 255, 255, 0.05)",
                    },
                  }}
                >
                  Attach file
                </Button>
              </label>
              {attachments.length > 0 && (
                <Box sx={{ mt: 2 }}>
                  {attachments.map((file, index) => (
                    <Box
                      key={index}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        mt: 1,
                        backgroundColor: "#121B24",
                        padding: "8px 12px",
                        borderRadius: "8px",
                        border: "1px solid rgba(255, 255, 255, 0.1)",
                      }}
                    >
                      <Typography variant="body2" sx={{ flex: 1 }}>
                        {file.name}
                      </Typography>
                      <IconButton
                        size="small"
                        onClick={() =>
                          setAttachments(
                            attachments.filter((_, i) => i !== index)
                          )
                        }
                        sx={{
                          color: "text.secondary",
                          "&:hover": {
                            backgroundColor: "rgba(255, 255, 255, 0.05)",
                          },
                        }}
                      >
                        <Close fontSize="small" />
                      </IconButton>
                    </Box>
                  ))}
                </Box>
              )}
            </Box>
          </Box>

          {/* Action Buttons */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              gap: 2,
              mt: 3,
              pt: 2,
              borderTop: "1px solid rgba(255, 255, 255, 0.1)",
              flexShrink: 0,
            }}
          >
            <Button
              variant="outlined"
              onClick={onClose}
              sx={{
                borderRadius: "8px",
                borderColor: "rgba(255, 255, 255, 0.1)",
                "&:hover": {
                  borderColor: "rgba(255, 255, 255, 0.2)",
                  backgroundColor: "rgba(255, 255, 255, 0.05)",
                },
              }}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              sx={{
                borderRadius: "8px",
                color: "white",
                backgroundColor: "#3F6DFF",
                "&:hover": {
                  backgroundColor: "#3F6DFF",
                },
                "&:disabled": {
                  backgroundColor: "rgba(0, 61, 254, 0.5)",
                  color: "gray",
                },
              }}
              onClick={handleSubmit}
              disabled={selectedQuotas.length === 0 || !message.trim()}
            >
              {singleRecipientMode ? "Send Message" : "Send Blast"}
            </Button>
          </Box>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default BlastModal;
