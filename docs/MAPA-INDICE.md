# Índice de funciones — generado, no se edita a mano

> `node tools/mapa.js` lo reescribe. `node tools/mapa.js --check` falla si
> no coincide con el código, y eso lo comprueba la suite.
>
> **La mitad que piensa está en [`MAPA-DE-LA-APP.md`](MAPA-DE-LA-APP.md)**:
> las cuentas, lo que tiene que cuadrar con qué, y qué se rompe si cambias
> cada cosa. Esto de aquí es sólo el callejero.

| | funciones |
|---|---|
| `Code_v3_fixed.gs` (servidor) | 366 |
| `Index_v3_fixed.html` (navegador) | 989 |
| **total** | **1355** |

## Sin llamadas desde el código (139)

Ojo: aquí caen también las que se llaman desde un `onclick=` del HTML y
los puntos de entrada de Apps Script. No es una lista de código muerto;
es dónde mirar para encontrarlo.

`doGet` · `getLegacyMaterialId` · `getCurrentStockForItem` · `packMath_` · `checkDuplicateMovement_` · `onOpen` · `onSelectionChange` · `onEdit` · `checkDeploymentReady` · `diagnoseApp_` · `testGemini_` · `scanGmailForDeliveries` · `parseEmailTextAsIncoming_` · `_reportClientError` · `nz` · `_rowModeBarHtml` · `_mountRowMode` · `toggleColEdit` · `finishColEdit` · `resetColEdit` · `_syncCabecera` · `openReportIssueModal` · `_onReportIssuePhotos` · `submitReportIssue` · `_llenarFiltroDeEstado` · `toggleStockDetail` · `exitSelectedStock` · `_toggleMovFiltros` · `_wireTarjetasMov` · `_wireTarjetasStock` · `toggleMovSelectAll` · `printSelectedLabels` · `editSelectedMovement` · `deleteSelectedMovements` · `renderProjectView` · `drawInventoryCharts` · `autoFillExitRows` · `_abrirCamposMas` · `autoExtractName` · `_busyText` · `_origProjDeducido` · `_sugArrancar` · `_checkStockSuggest` · `_applyStockSuggest` · `_fueraSobrante` · `_fueraOrigenAuto` · `_fueraAplicar` · `_applyExitMatSuggest` · `submitMultiExit` · `submitMultiEntry` · `switchSettingsTab` · `_tipEnter` · `_tipFollow` · `_personShow` · `_personFollow` · `submitAttachment` · `_initModalShield` · `closeIfOutside` · `closeMoveModalGuarded` · `triggerSimilarCheck` · `applySimilarHint` · `_maybeOfferCfgAdd` · `_deckEnter` · `_deckLeave` · `_deckTogglePin` · `toggleCfgBell` · `_avisarUbicacionAlParar` · `exportMovementsCSV` · `exportProjectCSV` · `toggleReservasTira` · `releaseEmptyReservationsConfirm` · `_toggleRdwActions` · `_rdwReassignFromDrawer` · `_vacInfo` · `_vacDestAllChanged` · `_vacAll` · `_vacSubmit` · `submitReassign` · `_rdwMoveFromDrawer` · `_moveTypeBarClick` · `openMediaPreview` · `_mediaPreviewOpenTab` · `_mediaPreviewDownload` · `closeMediaPreview` · `_triggerRackPhotoUpload` · `_handleRackPhotoFileChange` · `_quitarFotoDeEstante` · `_candPulsado` · `submitLockMaterial` · `toggleStockPanel` · `openMonitorModal` · `_monToggleCat` · `_monToggleItem` · `monitorSelectAll` · `saveMonitorSettings` · `renderIncoming` · `_incDupEditarLaQueExiste` · `_incDupCrearIgual` · `saveIncomingItem` · `_onIncFileChange` · `deleteIncomingItem` · `openEmailImport` · `_emailImportBack` · `runEmailImport` · `_emailSaveAll` · `_escAbrir` · `_escFoto` · `_labelsAll` · `_labelsPrint` · `_alsoArrivedSave` · `openWeekSchedule` · `_markArrivedFromPopup` · `closeMorningPopup` · `aiExtractFromModal` · `aiExtractFromIncoming` · `openUsersModal` · `toggleUsrSelectAll` · `openUserForm` · `editSelectedUser` · `toggleSelectedUsers` · `deleteSelectedUser` · `saveUser` · `_signOut` · `_vigilarVentanasQueSeAbren` · `_progHide` · `toggleDarkMode` · `_showSplashReload` · `_debounce` · `_filtrarAlEscribir` · `_safeOn` · `_quienSaltar` · `_quienGuardar` · `openLegal` · `togglePresence` · `_confirmOk` · `_confirmCancel` · `_promptOk` · `saveEditMov` · `_pulseSchedule`

## Servidor — `Code_v3_fixed.gs`

| función | línea | líneas | llama a | la llaman |
|---|---:|---:|---|---|
| `_clearRefreshPending_` | 5028 | 4 | — | `refreshDerivedSheetsSafely_` `refreshOrDefer_` |
| `_findMostRecentBackup_` | 8886 | 11 | `backupFolderName_` `getOrCreateFolder_` | `getBackupStatus` |
| `_findWebAppDeploymentId_` | 15236 | 10 | `_scriptApiRequest_` | `selfActivateWebApp_` |
| `_scriptApiRequest_` | 15249 | 19 | — | `_findWebAppDeploymentId_` `selfActivateWebApp_` |
| `_soltarCandadoPorReasignacion_` | 7083 | 16 | `auditLog_` | `reassignMaterial` |
| `acceptedDocFolderIds_` | 1849 | 9 | `acceptedDocFolderNames_` | `isFileWithinAppFolder_` |
| `acceptedDocFolderNames_` | 1821 | 15 | `docsFolderName_` | `acceptedDocFolderIds_` `isFileWithinAppFolder_` |
| `addIncoming` | 18645 | 69 | `cleanDisplay_` `ensureIncomingSheet_` `getUserRole` `incomingDateCell_` `incomingDateMode_` `incomingStatus_` `requireQuota_` `textSafeRow_` `uploadIncomingDoc_` `withStockLock_` | `_eiSave` `processMovementInner_` `saveIncomingItem` |
| `addMovementsBatch_` | 5282 | 949 | `adjustDirection_` `anotarRotulo_` `applyMovementToSnapshot_` `auditLog_` `autorDeLaFila_` `buildStockSnapshot_` `canSeeCosts_` `checkDuplicateInValues_` `checkNotifications_` `cleanDisplay_` `cuentaComoAjuste_` `dedupeMovementIds_` `enforceMaterialLock_` `ensureArchiveWidth_` `getActiveLocksMap_` `getMaterialId` `loadConfig` `locsParaPantalla_` `logError_` `mapaDeUbicaciones_` `movementValues_` `moverReservasDeTraslados_` `newRequestId_` `normalizeString` `parseArchiveRow` `refreshDerivedSheets_` `reservedQtyFromRacks_` `richTextForDocLinks_` `round2_` `round6_` `saveAvgCostUpdates_` `sendBatchNotifyEmail_` `shortStockTag_` `statusForMoveType_` `sugerirUbicacion_` `textSafeRow_` `ubicacionDeLlegada_` `uniqueMovId_` `uploadDocGroups_` `uploadFiles_` `writeMovIdColumn_` | `addMultiEntry` `addMultiExit` `commitImport` `moveLocationContents` `processMovementInner_` `reassignMaterial` |
| `addMultiEntry` | 6574 | 99 | `addMovementsBatch_` `requireAuth_` `sendPmGroupedEmails_` | `processMovementInner_` `submitMultiEntry` |
| `addMultiExit` | 7103 | 61 | `addMovementsBatch_` `requireAuth_` | `processMovementInner_` `submitMultiExit` |
| `addUser` | 16522 | 32 | `auditLog_` `basicNiega_` `ensureUsersSheet_` `invitarUsuario_` `requireAuth_` `textCell_` | `_guardarUsuario_` `adminAction_` `processMovementInner_` |
| `addUser_` | 11617 | 5 | `textCell_` | `adminAction_` |
| `adjustDirection_` | 16177 | 5 | — | `addMovementsBatch_` `modifyMovementLocked_` |
| `adminAction_` | 11565 | 11 | `addUser` `addUser_` `backfillMovementIds_` `movementIdStatus_` `removeUser` `removeUser_` `runReconciliation_` `updateMinStock_` `updateTruck_` | `processMovementInner_` |
| `adminNotifyEmail_` | 790 | 7 | `loadConfig` | `checkNotifications_` `modifyMovementLocked_` `notifyAdminOfError_` `requirePerm_` `runBackupNow_` |
| `adoptarUsuarioDeConfig_` | 3041 | 22 | `auditLog_` `ensureUsersSheet_` | `getUserRole` `revisarUsuarios_` |
| `alinearPapelera_` | 7623 | 31 | — | `ensureTrashSheet_` `findTrashedById_` `manageMaterialLocked_` |
| `anchosDelArchivo_` | 1133 | 13 | — | `aplicarFormatoEstandar_` |
| `anotarRotulo_` | 6440 | 6 | `normalizeString` | `addMovementsBatch_` `buildStockSnapshot_` `calculateStock` `refreshDerivedSheets_` |
| `aplicarAEstantes_` | 4230 | 26 | `cuentaComoAjuste_` `findFirstWarehouseLoc` | `applyMovementToSnapshot_` `calculateStock` `getCurrentStockForItem` `refreshDerivedSheets_` |
| `aplicarFormatoEstandar_` | 1167 | 89 | `anchosDelArchivo_` `gruposDeFormato_` `hojaVacia_` `notasPorHoja_` `protegerConAviso_` | `ensureCoreSheets_` `menuCheckInstallation` `menuPrepareMasterTemplate` |
| `applyDataQualityFix` | 19391 | 4 | `applyDataQualityFixLocked_` `requireAuth_` `withStockLock_` | `_dqApply` `processMovementInner_` |
| `applyDataQualityFixLocked_` | 19396 | 53 | `dqFillGapLocked_` `manageMaterialLocked_` `mergeConfigValuesLocked_` `mergeLocationsLocked_` | `applyDataQualityFix` |
| `applyMovementToSnapshot_` | 6471 | 6 | `aplicarAEstantes_` `totalEnEstantes_` | `addMovementsBatch_` `buildStockSnapshot_` |
| `applyReservationsAndFinalize_` | 4054 | 116 | `reservedQtyFromRacks_` `saldarEstantes_` `totalEnEstantes_` | `calculateStock` `getInitialData` `stockAfterParaIds_` |
| `archiveOldMovements` | 7766 | 457 | `auditLog_` `avisarFalloDeArchivo_` `contarConDatos_` `dedupeMovementIds_` `ensureArchiveHistorySheet_` `ensureArchiveWidth_` `escribirHojaCompleta_` `loadConfig` `logError_` `newRequestId_` `padRow_` `writeMovIdColumn_` | `archiveOldMovementsTrigger` `menuArchivarAhora` `menuProbarArchivado` `updateConfig` |
| `archiveOldMovementsTrigger` | 8289 | 15 | `archiveOldMovements` `auditLog_` `requireOwnerContext_` `setVerifiedAuth_` | `ensureArchiveTrigger_` `menuCheckInstallation` |
| `auditLog_` | 13428 | 5 | `textCell_` | `_soltarCandadoPorReasignacion_` `addMovementsBatch_` `addUser` `adoptarUsuarioDeConfig_` `archiveOldMovements` `archiveOldMovementsTrigger` `avisarFalloDeArchivo_` `backfillMovementIds_` `clearErrorLog` `commitImport` `deleteMaterialPack` `deleteMovements` `deleteRackPhoto` `deleteUserRow` `dqFillGapLocked_` `ensureCoreSheets_` `invitarUsuario_` `lockMaterial` `manageMaterialLocked_` `managePmDirectory` `menuNormalizeStatus` `mergeConfigValuesLocked_` `mergeLocationsLocked_` `modifyMovementLocked_` `moveLocationContents` `moverReservasDeTraslados_` `reassignMaterial` `refreshDerivedSheets_` `registrarAccesoDenegado_` `removeUser` `reportIssue` `runBackupNow_` `runDataQualityScan` `saveColumnPrefs` `saveCompanyProfile` `saveDailyReportSettings` `saveLocationLayout` `saveMaterialPack` `saveSetupWizard` `selfActivateWebApp_` `setAiKey` `setBackupEnabled` `setMaterialPrice` `setRolePerms` `setWarehouseRoleLabel` `undoImport` `undoMoveBatch` `unlockMaterial` `unlockMaterials` `updateConfig` `updateMinStockBulk` `updateUser` `uploadRackPhoto` |
| `autorDeLaFila_` | 627 | 3 | — | `addMovementsBatch_` |
| `avisarDeStockImposible_` | 13749 | 23 | `logError_` | `getInitialData` |
| `avisarFalloDeArchivo_` | 8266 | 22 | `auditLog_` `basicApagado_` `loadConfig` | `archiveOldMovements` |
| `avisoDeEnlaceEnTexto_` | 15105 | 5 | — | `mostrarEnlaceDeLaApp_` |
| `backfillMovementIds_` | 13351 | 75 | `auditLog_` `ensureArchiveWidth_` `textCell_` `uniqueMovId_` `withStockLock_` | `adminAction_` |
| `backupEnabled_` | 8596 | 9 | `dailyBackupTrigger` | `getBackupStatus` `setBackupEnabled` |
| `backupFolderName_` | 775 | 1 | `companySettings_` | `_findMostRecentBackup_` `getBackupStatus` `listBackups_` `menuRunBackupNow` `organizeDriveFolders_` `renamedAppFolders_` `runBackupNow_` |
| `basicApagado_` | 246 | 1 | — | `avisarFalloDeArchivo_` `checkNotifications_` `createStartHereSheet_` `ensureArchiveTrigger_` `ensureBackupTrigger_` `ensureCheckinTrigger_` `getActiveLocksMap_` `getSetupState` `getUserRole` `invitarUsuario_` `leerFilasDelFichero_` `modifyMovementLocked_` `notifyAdminOfError_` `onEdit` `onOpen` `onSelectionChange` `requireAuth_` `requireOwnerContext_` `runCheckin_` `runDailyReport_` `saveBasicIdentity` `sendBatchNotifyEmail_` `sendPmGroupedEmails_` `tirarALaPapeleraDeDrive_` |
| `basicIdentidad_` | 286 | 7 | — | `getInitialData` `getUserRole` |
| `basicNiega_` | 325 | 7 | — | `addUser` `deleteRackPhoto` `photosToDocPdf_` `removeUser` `runBackupOnDemand` `scanGmailForDeliveries` `setAiKey` `setBackupEnabled` `setRolePerms` `updateUser` `uploadRackPhoto` |
| `borrarFilasEnTanda_` | 12823 | 106 | `ensureArchiveHistorySheet_` `ensureArchiveWidth_` `ensureTrashSheet_` `escribirHojaCompleta_` `textSafeRow_` | `deleteMovements` `undoImport` `undoMoveBatch` |
| `buildStockFromDerivedSheets_` | 4315 | 69 | `getMaterialId` | `getInitialData` `stockAfterParaIds_` |
| `buildStockSnapshot_` | 6352 | 50 | `anotarRotulo_` `applyMovementToSnapshot_` `getMaterialId` `normalizeString` `saldarEstantes_` `tipoDeMovimiento_` `totalEnEstantes_` | `addMovementsBatch_` `manageMaterialLocked_` `undoMoveBatch` |
| `bumpDataStamp_` | 5159 | 11 | — | `processMovement` |
| `cacheGet_` | 10261 | 10 | — | `getMaterialLocks` `getRackPhotos` |
| `calculateStock` | 3869 | 126 | `anotarRotulo_` `aplicarAEstantes_` `applyReservationsAndFinalize_` `cuentaComoAjuste_` `getMaterialId` `normalizeString` | `getInitialData` |
| `callerCanReadDriveFile_` | 11293 | 27 | — | `importDriveFileIntoFolder_` |
| `candadosDespues_` | 10621 | 3 | `getMaterialLocks` | `unlockMaterial` `unlockMaterials` |
| `canSeeCosts_` | 2727 | 6 | `rolePerms_` | `addMovementsBatch_` `getInitialData` `loadOlderHistory` `manageMaterialLocked_` `modifyMovementLocked_` `setMaterialPrice` |
| `checkDeploymentReady` | 14951 | 8 | `requireOwnerContext_` | — |
| `checkDuplicateInValues_` | 6480 | 29 | `normalizeString` | `addMovementsBatch_` |
| `checkDuplicateMovement_` | 11188 | 50 | `normalizeString` | — |
| `checkNotifications_` | 14049 | 24 | `adminNotifyEmail_` `basicApagado_` `companySettings_` `loadConfig` | `addMovementsBatch_` |
| `chooseImportSheet_` | 11969 | 14 | — | `leerFilasDelFichero_` |
| `classifyErrorSeverity_` | 13698 | 10 | — | `processMovement` |
| `cleanDisplay_` | 3238 | 3 | — | `addIncoming` `addMovementsBatch_` `commitImport` `modifyMovementLocked_` `reassignMaterial` `setMaterialPrice` `updateConfig` `updateIncoming` |
| `clearErrorLog` | 13902 | 32 | `auditLog_` `ensureErrorLogSheet_` `requireAuth_` | `_clearErrorLog` `processMovementInner_` |
| `columnPrefs_` | 17028 | 10 | — | `getInitialData` |
| `commitImport` | 12474 | 171 | `addMovementsBatch_` `auditLog_` `cleanDisplay_` `leerFilasDelFichero_` `loadConfig` `logError_` `newRequestId_` `requireAuth_` `resumenDeImportacion_` `writeConfigColumn_` `writeConfigColumns_` | `_commitImport` `processMovementInner_` |
| `companySettings_` | 665 | 14 | — | `backupFolderName_` `checkNotifications_` `doGet` `docsFolderName_` `feedbackFolderName_` `getSetupState` `invitarUsuario_` `masterFolderName_` `modifyMovementLocked_` `notifyAdminOfError_` `onOpen` `onSelectionChange` `publicCompany_` `reportIssue` `runCheckin_` `runDailyReport_` `saveCompanyProfile` `saveSetupWizard` `sendBatchNotifyEmail_` `sendPmGroupedEmails_` |
| `contarConDatos_` | 8231 | 8 | — | `archiveOldMovements` |
| `createLegalSheets_` | 14643 | 32 | — | `createStartHereSheet_` |
| `createStartHereSheet_` | 14699 | 155 | `basicApagado_` `createLegalSheets_` `sheetLink_` | `explainDialogPermission_` `menuPrepareMasterTemplate` `onOpen` |
| `cuentaComoAjuste_` | 16210 | 3 | — | `addMovementsBatch_` `aplicarAEstantes_` `calculateStock` `modifyMovementLocked_` `ubicacionDeLlegada_` |
| `dailyBackupTrigger` | 8336 | 5 | `requireOwnerContext_` `runBackupNow_` `setVerifiedAuth_` | `backupEnabled_` `ensureBackupTrigger_` `menuCheckInstallation` `setBackupEnabled` |
| `dailyCheckinTrigger` | 8981 | 21 | `requireOwnerContext_` `runCheckin_` | `ensureCheckinTrigger_` `menuCheckInstallation` |
| `dailyReportHtml_` | 9429 | 69 | `escHtml_` | `runDailyReport_` |
| `dailyReportMovements_` | 9292 | 36 | `parseArchiveRow` | `runDailyReport_` |
| `dailyReportRecipients_` | 9143 | 11 | `dailyReportSettings_` | `getDailyReportSettings` `menuCheckInstallation` `runDailyReport_` `sendDailyReportNow` |
| `dailyReportSettings_` | 9128 | 13 | — | `dailyReportRecipients_` `ensureDailyReportTrigger_` `getDailyReportSettings` `menuCheckInstallation` `runDailyReport_` `sendDailyReportNow` |
| `dailyReportTrigger` | 9272 | 13 | `requireOwnerContext_` `runDailyReport_` `setVerifiedAuth_` | `ensureDailyReportTrigger_` |
| `dataStamp_` | 5171 | 5 | — | `getInitialData` `pulse` |
| `dedupeMovementIds_` | 13278 | 23 | `uniqueMovId_` | `addMovementsBatch_` `archiveOldMovements` |
| `deleteIncoming` | 18778 | 20 | `getUserRole` `requireQuota_` `withStockLock_` | `_doDeleteIncomingItem` `processMovementInner_` |
| `deleteMaterialPack` | 7504 | 26 | `auditLog_` `requireAuth_` `requirePerm_` | `_packsPanelDelete` `processMovementInner_` |
| `deleteMovements` | 13093 | 37 | `auditLog_` `borrarFilasEnTanda_` `refreshDerivedSheets_` `requireAuth_` `requirePerm_` `withStockLock_` | `_tandaPaso` `processMovementInner_` |
| `deleteRackPhoto` | 11108 | 26 | `auditLog_` `basicNiega_` `docLinkFileId_` `requireAuth_` `tirarALaPapeleraDeDrive_` | `_quitarFotoDeEstante` `processMovementInner_` |
| `deleteUserRow` | 16789 | 33 | `auditLog_` `limpiarUsuarioDeConfig_` `requireAuth_` | `deleteUserPermanently` `processMovementInner_` |
| `describeMatIdFixes_` | 13472 | 14 | — | `refreshDerivedSheets_` |
| `detectFolderPrefixes_` | 15468 | 12 | — | `menuCheckInstallation` |
| `diaDelInforme_` | 9251 | 5 | — | `runDailyReport_` |
| `diagnoseApp_` | 20027 | 35 | `getInitialData` `getUserRole` `loadConfig` `requireOwnerContext_` `setVerifiedAuth_` | — |
| `dismissSystemCard` | 13522 | 13 | `requireAuth_` `sysDismissKey_` | `_dismissSysCard` `processMovementInner_` |
| `distanciaEdicion_` | 5259 | 22 | — | `sugerirUbicacion_` |
| `docIdSigueEnUso_` | 10813 | 25 | `docLinkFileId_` | `trashDroppedDocs_` |
| `docLinkFileId_` | 10796 | 10 | — | `deleteRackPhoto` `docIdSigueEnUso_` `forgetRackPhotos_` `trashDroppedDocs_` `uploadRackPhoto` |
| `docsFolderName_` | 774 | 1 | `companySettings_` | `acceptedDocFolderNames_` `menuRevokePublicSharing` `organizeDriveFolders_` `renamedAppFolders_` `saveCompanyProfile` `saveSetupWizard` `uploadDocGroups_` `uploadFiles_` `uploadRackPhoto` |
| `doGet` | 1620 | 53 | `companySettings_` `handleOAuthCallback_` | — |
| `dqDigitsOf_` | 19350 | 3 | — | `runDataQualityScan` |
| `dqEditDistance_` | 19364 | 20 | — | `runDataQualityScan` |
| `dqFillGapLocked_` | 19458 | 62 | `auditLog_` `dqReadRows_` `normalizeString` `refreshOrDefer_` `rewriteArchiveColumn_` | `applyDataQualityFixLocked_` |
| `dqId_` | 18867 | 3 | — | `runDataQualityScan` |
| `dqReadRows_` | 18852 | 12 | — | `dqFillGapLocked_` `runDataQualityScan` |
| `driveThumbnailAtSize_` | 1757 | 17 | — | `getPrivateFileThumbnail` |
| `emailFromIdToken_` | 2311 | 8 | — | `handleOAuthCallback_` |
| `enforceMaterialLock_` | 10529 | 28 | — | `addMovementsBatch_` |
| `ensureArchiveHistorySheet_` | 7729 | 12 | `readWidth_` | `archiveOldMovements` `borrarFilasEnTanda_` `ensureCoreSheets_` `loadOlderHistory` `manageMaterialLocked_` `mergeConfigValuesLocked_` `mergeLocationsLocked_` `refreshDerivedSheets_` `updateConfig` |
| `ensureArchiveTrigger_` | 8307 | 9 | `archiveOldMovementsTrigger` `basicApagado_` | `menuCheckInstallation` `updateConfig` |
| `ensureArchiveWidth_` | 642 | 5 | — | `addMovementsBatch_` `archiveOldMovements` `backfillMovementIds_` `borrarFilasEnTanda_` `ensureTrashSheet_` `manageMaterialLocked_` `writeMovIdColumn_` |
| `ensureBackupTrigger_` | 8931 | 9 | `basicApagado_` `dailyBackupTrigger` | `menuCheckInstallation` `menuRunBackupNow` `saveSetupWizard` `setBackupEnabled` |
| `ensureCheckinTrigger_` | 8969 | 11 | `basicApagado_` `dailyCheckinTrigger` | `menuCheckInstallation` `saveSetupWizard` |
| `ensureCoreSheets_` | 898 | 124 | `aplicarFormatoEstandar_` `auditLog_` `ensureArchiveHistorySheet_` `ensureErrorLogSheet_` `ensureIncomingSheet_` `ensureMaterialLocksSheet_` `ensurePmDirectorySheet_` `ensureRackPhotosSheet_` `ensureUsersSheet_` `ensureWasteSheet_` `fillMissingHeaders_` `renombrarCabeceras_` | `getInitialData` `menuCheckInstallation` `saveSetupWizard` |
| `ensureDailyReportTrigger_` | 9163 | 69 | `dailyReportSettings_` `dailyReportTrigger` | `menuCheckInstallation` `saveDailyReportSettings` |
| `ensureErrorLogSheet_` | 13621 | 10 | — | `clearErrorLog` `ensureCoreSheets_` `getErrorLog` `logError_` |
| `ensureIncomingSheet_` | 18471 | 18 | — | `addIncoming` `ensureCoreSheets_` `updateIncoming` |
| `ensureMaterialLocksSheet_` | 10244 | 10 | — | `ensureCoreSheets_` `lockMaterial` `moverReservasDeTraslados_` |
| `ensurePacksSheet_` | 7396 | 10 | — | `saveMaterialPack` |
| `ensurePmDirectorySheet_` | 10123 | 10 | — | `ensureCoreSheets_` `getPmDirectory` `managePmDirectory` |
| `ensureRackPhotosSheet_` | 11002 | 10 | — | `ensureCoreSheets_` `uploadRackPhoto` |
| `ensureTrashSheet_` | 7655 | 23 | `alinearPapelera_` `ensureArchiveWidth_` `padRow_` `readWidth_` | `borrarFilasEnTanda_` `manageMaterialLocked_` |
| `ensureUnderMaster_` | 717 | 11 | `getMasterFolder_` | `getOrCreateFolder_` |
| `ensureUsersSheet_` | 16434 | 11 | — | `addUser` `adoptarUsuarioDeConfig_` `ensureCoreSheets_` `revisarUsuarios_` `saveSetupWizard` |
| `ensureWasteSheet_` | 7364 | 10 | — | `ensureCoreSheets_` `refreshDerivedSheets_` |
| `erroresDeFilaImport_` | 12054 | 14 | — | `leerFilasDelFichero_` |
| `escapeHtmlSrv_` | 2325 | 5 | — | `handleOAuthCallback_` |
| `escHtml_` | 13858 | 4 | — | `dailyReportHtml_` `invitarUsuario_` `notifyAdminOfError_` `pintarEnlaceEnVentana_` `runCheckin_` |
| `escribirHojaCompleta_` | 8250 | 10 | `textSafeRow_` | `archiveOldMovements` `borrarFilasEnTanda_` |
| `esDeLaImportacion_` | 12964 | 7 | — | `undoImport` |
| `excelToSheets_` | 11899 | 65 | — | `leerFilasDelFichero_` |
| `explainDialogPermission_` | 14911 | 27 | `createStartHereSheet_` | `showSetupWizardDialog` |
| `extractDocumentInfo` | 20381 | 80 | `geminiErrorText_` `geminiFetch_` `getUserRole` | `aiExtractFromIncoming` `aiExtractFromModal` |
| `fechaUS_` | 9260 | 4 | — | `runDailyReport_` |
| `feedbackFolderName_` | 776 | 1 | `companySettings_` | `organizeDriveFolders_` `renamedAppFolders_` `reportIssue` |
| `fillMissingHeaders_` | 1271 | 21 | — | `ensureCoreSheets_` |
| `findFirstWarehouseLoc` | 4171 | 9 | — | `aplicarAEstantes_` |
| `findMovementById_` | 7682 | 25 | `padRow_` `readWidth_` | `manageMaterialLocked_` `modifyMovementLocked_` |
| `findTrashedById_` | 7710 | 18 | `alinearPapelera_` | `manageMaterialLocked_` `modifyMovementLocked_` |
| `folderPrefixFor_` | 779 | 7 | — | `saveSetupWizard` |
| `forgetRackPhotos_` | 17287 | 22 | `docLinkFileId_` `tirarALaPapeleraDeDrive_` | `saveLocationLayout` |
| `geminiErrorText_` | 2001 | 52 | — | `extractDocumentInfo` `parseIncomingEmail` `setAiKey` |
| `geminiFetch_` | 2197 | 18 | `geminiModels_` `geminiUrl_` | `extractDocumentInfo` `parseEmailsBatch_` `parseIncomingEmail` `setAiKey` |
| `geminiModel_` | 1962 | 4 | — | `geminiModels_` `getAiStatus` `testGemini_` |
| `geminiModels_` | 1970 | 14 | `geminiModel_` | `geminiFetch_` `parseEmailTextAsIncoming_` |
| `geminiUrl_` | 1985 | 3 | — | `geminiFetch_` `testGemini_` |
| `getActiveLocksMap_` | 10307 | 43 | `basicApagado_` `normalizeString` | `addMovementsBatch_` `getCurrentStockForItem` `getInitialData` `reassignMaterial` `stockAfterParaIds_` `undoMoveBatch` |
| `getAiStatus` | 2065 | 9 | `geminiModel_` `requireAuth_` | `_loadAiStatus` `processMovementInner_` |
| `getBackupStatus` | 8774 | 81 | `_findMostRecentBackup_` `backupEnabled_` `backupFolderName_` `listBackups_` `requireAuth_` | `_loadBackupStatus` `processMovementInner_` |
| `getCurrentStockForItem` | 7311 | 52 | `aplicarAEstantes_` `getActiveLocksMap_` `getMaterialId` `movementValues_` `normalizeString` `reservedQtyFromRacks_` `saldarEstantes_` `tipoDeMovimiento_` `totalEnEstantes_` | — |
| `getDailyReportSettings` | 9500 | 6 | `dailyReportRecipients_` `dailyReportSettings_` `requireAuth_` | `_loadDailyReport` `processMovementInner_` `saveDailyReportSettings` |
| `getErrorLog` | 13935 | 21 | `ensureErrorLogSheet_` `pruneErrorLog_` `requireAuth_` | `_loadSettings` `_refrescarErrorLog` `processMovementInner_` |
| `getIncoming` | 18520 | 67 | `getUserRole` `incomingCellDate_` `incomingDateMode_` `requireQuota_` `safeStr_` | `getInitialData` |
| `getInitialData` | 3375 | 425 | `applyReservationsAndFinalize_` `avisarDeStockImposible_` `basicIdentidad_` `buildStockFromDerivedSheets_` `calculateStock` `canSeeCosts_` `columnPrefs_` `dataStamp_` `ensureCoreSheets_` `getActiveLocksMap_` `getIncoming` `getMaterialLocks` `getMonitoredMaterials` `getRackPhotos` `getSystemActivity_` `getUserRole` `getUsers` `heartbeat` `loadConfig` `logError_` `newRequestId_` `oauthCfg_` `parseArchiveRow` `parsedHistoryMovements_` `publicCompany_` `readPacks_` `redirectUri_` `refreshDerivedSheetsSafely_` `refreshPending_` `requireQuota_` `rolePerms_` `setVerifiedAuth_` `totalesDelTablero_` `userDirectory_` `warehouseRoleLabel_` | `diagnoseApp_` `loadDataFromGoogle` |
| `getLegacyMaterialId` | 3370 | 3 | `normalizeString` | — |
| `getMasterFolder_` | 706 | 8 | `masterFolderName_` | `ensureUnderMaster_` `organizeDriveFolders_` |
| `getMaterialId` | 3366 | 3 | `normalizeString` | `addMovementsBatch_` `buildStockFromDerivedSheets_` `buildStockSnapshot_` `calculateStock` `getCurrentStockForItem` `getOutstandingBySite` `loadConfig` `lockMaterial` `manageMaterialLocked_` `modifyMovementLocked_` `moverDependencias_` `processMovementInner_` `reassignMaterial` `refreshDerivedSheets_` `runDataQualityScan` `saveAvgCostUpdates_` `setMaterialPrice` `undoMoveBatch` |
| `getMaterialLocks` | 10272 | 4 | `cacheGet_` `getMaterialLocksUncached_` `requireAuth_` | `candadosDespues_` `getInitialData` |
| `getMaterialLocksUncached_` | 10277 | 27 | `normalizeString` | `getMaterialLocks` |
| `getMaterialPacks` | 7457 | 4 | `readPacks_` `requireAuth_` | `processMovementInner_` |
| `getMonitoredMaterials` | 20361 | 12 | `getUserRole` `requireQuota_` | `getInitialData` |
| `getOrCreateFolder_` | 11525 | 38 | `ensureUnderMaster_` | `_findMostRecentBackup_` `listBackups_` `reportIssue` `runBackupNow_` `saveCompanyProfile` `saveSetupWizard` `uploadDocGroups_` `uploadFiles_` `uploadRackPhoto` |
| `getOutstandingBySite` | 7235 | 75 | `getMaterialId` `getUserRole` `movementValues_` `normalizeString` `requireAuth_` `requireQuota_` `setVerifiedAuth_` `tipoDeMovimiento_` | `_fueraPedir` |
| `getPmDirectory` | 10134 | 13 | `ensurePmDirectorySheet_` `requireAuth_` | `_initMultiMatSection` `_loadSettings` `_renderPmDirectoryTab` `processMovementInner_` `sendPmGroupedEmails_` |
| `getPrivateFileData` | 1695 | 17 | `resolveOwnFile_` | `_privPump` |
| `getPrivateFileThumbnail` | 1737 | 14 | `driveThumbnailAtSize_` `resolveOwnFile_` | `_privPump` |
| `getRackPhotos` | 11014 | 4 | `cacheGet_` `getRackPhotosUncached_` `requireAuth_` | `getInitialData` |
| `getRackPhotosUncached_` | 11019 | 20 | — | `getRackPhotos` |
| `getSettings` | 16827 | 29 | `loadConfig` `publicCompany_` `requireAuth_` | `_loadSettings` `processMovementInner_` |
| `getSetupState` | 841 | 29 | `basicApagado_` `companySettings_` `requireQuota_` | `_offerSetupIfUnconfigured` `loadDataFromGoogle` |
| `getSpaceUsage` | 8654 | 32 | `requireAuth_` `spaceEstimate_` | `_loadSpaceUsage` `processMovementInner_` |
| `getSystemActivity_` | 13547 | 69 | `sysDismissedSet_` | `getInitialData` |
| `getUserRole` | 2845 | 132 | `adoptarUsuarioDeConfig_` `basicApagado_` `basicIdentidad_` `verifySessionToken_` | `addIncoming` `deleteIncoming` `diagnoseApp_` `extractDocumentInfo` `getIncoming` `getInitialData` `getMonitoredMaterials` `getOutstandingBySite` `heartbeat` `processMovement` `pulse` `reportIssue` `resolveOwnFile_` `saveBasicIdentity` `updateIncoming` |
| `getUsers` | 16497 | 24 | `requireAuth_` | `_loadUsersTable` `getInitialData` `processMovementInner_` |
| `gruposDeFormato_` | 1081 | 17 | — | `aplicarFormatoEstandar_` |
| `handleOAuthCallback_` | 2331 | 36 | `emailFromIdToken_` `escapeHtmlSrv_` `oauthCfg_` `redirectUri_` | `doGet` |
| `hash32_` | 12411 | 7 | — | `resumenDeImportacion_` |
| `heartbeat` | 16339 | 34 | `getUserRole` `throttle_` | `_pulseOnce` `getInitialData` `pulse` `toggleAccountMenu` |
| `historyValues_` | 6294 | 7 | — | `movementValues_` `parsedHistoryMovements_` `refreshDerivedSheets_` |
| `hojaVacia_` | 1149 | 3 | — | `aplicarFormatoEstandar_` |
| `idDeDespliegue_` | 2283 | 4 | — | `menuCheckInstallation` `selfActivateWebApp_` |
| `importacionConHuella_` | 12738 | 15 | `importacionesRecientes_` | `parseImportFile` |
| `importacionesRecientes_` | 12695 | 36 | — | `importacionConHuella_` `listImports` |
| `importDriveFileIntoFolder_` | 11251 | 34 | `callerCanReadDriveFile_` `logError_` `newRequestId_` `requireAuth_` | `uploadDocGroups_` |
| `incomingCellDate_` | 18590 | 4 | — | `getIncoming` |
| `incomingDateCell_` | 18597 | 3 | — | `addIncoming` `updateIncoming` |
| `incomingDateMode_` | 18466 | 4 | — | `addIncoming` `getIncoming` `parseIncomingEmail` `updateIncoming` |
| `incomingStatus_` | 18608 | 7 | — | `addIncoming` `updateIncoming` |
| `informeDeArchivado_` | 15535 | 80 | — | `menuArchivarAhora` `menuProbarArchivado` |
| `invitarUsuario_` | 16573 | 57 | `auditLog_` `basicApagado_` `companySettings_` `escHtml_` `logError_` `savedWebAppUrl_` | `addUser` |
| `isFileWithinAppFolder_` | 1869 | 14 | `acceptedDocFolderIds_` `acceptedDocFolderNames_` | `resolveOwnFile_` `tirarALaPapeleraDeDrive_` |
| `isGmailScanEnabled` | 2223 | 4 | — | `scanGmailForDeliveries` |
| `leerFilasDelFichero_` | 12075 | 202 | `basicApagado_` `chooseImportSheet_` `erroresDeFilaImport_` `excelToSheets_` `numeroDeFichero_` | `commitImport` `parseImportFile` |
| `limpiarUsuarioDeConfig_` | 11658 | 15 | — | `deleteUserRow` `removeUser_` |
| `listBackups_` | 8871 | 14 | `backupFolderName_` `getOrCreateFolder_` | `getBackupStatus` |
| `listImports` | 12754 | 4 | `importacionesRecientes_` `requireAuth_` | `_loadImportHistory` `processMovementInner_` |
| `listMaterials` | 17750 | 16 | `requireAuth_` | `_loadMatList` `_loadSettings` `processMovementInner_` |
| `loadConfig` | 3065 | 83 | `getMaterialId` `requireAuth_` | `addMovementsBatch_` `adminNotifyEmail_` `archiveOldMovements` `avisarFalloDeArchivo_` `checkNotifications_` `commitImport` `diagnoseApp_` `getInitialData` `getSettings` `loQueCrearia_` `modifyMovementLocked_` `parseIncomingEmail` `reassignMaterial` `reportIssue` `runBackupNow_` `runCheckin_` `runDataQualityScan` `setMaterialPrice` |
| `loadOlderHistory` | 9575 | 39 | `canSeeCosts_` `ensureArchiveHistorySheet_` `parseArchiveRow` `requireAuth_` | `_loadOlderHistoryClicked` `_spotMovementRows` `processMovementInner_` |
| `locationBlockReason_` | 17276 | 8 | — | `saveLocationLayout` |
| `locationUsage_` | 17235 | 37 | — | `saveLocationLayout` |
| `lockMaterial` | 10560 | 43 | `auditLog_` `ensureMaterialLocksSheet_` `getMaterialId` `normalizeString` `requireAuth_` `textCell_` | `_rehacerReserva` `processMovementInner_` `submitLockMaterial` |
| `locsParaPantalla_` | 6450 | 10 | — | `addMovementsBatch_` |
| `logClientError` | 13960 | 8 | `logError_` `newRequestId_` `requireAuth_` | `_reportClientError` `processMovementInner_` |
| `logError_` | 13773 | 20 | `ensureErrorLogSheet_` `notifyAdminOfError_` `sanitizeErrorContext_` `textCell_` | `addMovementsBatch_` `archiveOldMovements` `avisarDeStockImposible_` `commitImport` `getInitialData` `importDriveFileIntoFolder_` `invitarUsuario_` `logClientError` `processMovement` `reassignMaterial` `resolveOwnFile_` `runBackupNow_` `tirarALaPapeleraDeDrive_` `undoMoveBatch` `writeConfigColumns_` |
| `loQueCrearia_` | 12423 | 29 | `loadConfig` `normalizeString` | `parseImportFile` |
| `makeSessionToken_` | 2289 | 6 | `serverSecret_` | `pollLogin` |
| `manageMaterial` | 17991 | 12 | `manageMaterialLocked_` `requireAuth_` `requirePerm_` `withStockLock_` | `_doDeleteMovementRow` `_emptyTrash` `_emptyTrashSeguir` `_loadMoves` `_loadTrash` `_matCall` `_restoreMovement` `manageMaterialLocked_` `processMovementInner_` |
| `manageMaterialLocked_` | 18004 | 439 | `alinearPapelera_` `auditLog_` `buildStockSnapshot_` `canSeeCosts_` `ensureArchiveHistorySheet_` `ensureArchiveWidth_` `ensureTrashSheet_` `findMovementById_` `findTrashedById_` `getMaterialId` `manageMaterial` `moverDependencias_` `normalizeString` `padRow_` `parseArchiveRow` `refreshOrDefer_` `requireAuth_` `rewriteArchiveColumn_` `stockAfterParaIds_` `textSafeRow_` | `applyDataQualityFixLocked_` `manageMaterial` |
| `managePmDirectory` | 10149 | 47 | `auditLog_` `ensurePmDirectorySheet_` `requireAuth_` `textCell_` | `_pmDirAdd` `_pmDirDelete` `processMovementInner_` |
| `mapaDeUbicaciones_` | 5220 | 9 | `normalizeString` | `addMovementsBatch_` |
| `masterFolderName_` | 704 | 1 | `companySettings_` | `getMasterFolder_` `renamedAppFolders_` |
| `menuActivateWebApp` | 15119 | 14 | `mostrarEnlaceDeLaApp_` `requireOwnerContext_` `selfActivateWebApp_` `setVerifiedAuth_` | `onOpen` |
| `menuArchivarAhora` | 15634 | 67 | `archiveOldMovements` `informeDeArchivado_` `requireOwnerContext_` `setVerifiedAuth_` | `onOpen` |
| `menuCheckInstallation` | 15702 | 296 | `aplicarFormatoEstandar_` `archiveOldMovementsTrigger` `dailyBackupTrigger` `dailyCheckinTrigger` `dailyReportRecipients_` `dailyReportSettings_` `detectFolderPrefixes_` `ensureArchiveTrigger_` `ensureBackupTrigger_` `ensureCheckinTrigger_` `ensureCoreSheets_` `ensureDailyReportTrigger_` `idDeDespliegue_` `renamedAppFolders_` `revisarConfigFila2_` `revisarUsuarios_` `serverSecret_` | `onOpen` |
| `menuNormalizeStatus` | 16224 | 53 | `auditLog_` `requireOwnerContext_` `setVerifiedAuth_` `statusForMoveType_` `textCell_` | `onOpen` |
| `menuOpenApp` | 16306 | 29 | `mostrarEnlaceDeLaApp_` | `onOpen` |
| `menuOrganizeDrive` | 763 | 10 | `organizeDriveFolders_` | `onOpen` |
| `menuPrepareMasterTemplate` | 15999 | 89 | `aplicarFormatoEstandar_` `createStartHereSheet_` `requireOwnerContext_` | `onOpen` |
| `menuProbarArchivado` | 15496 | 25 | `archiveOldMovements` `informeDeArchivado_` `requireOwnerContext_` `setVerifiedAuth_` | `onOpen` |
| `menuReconcile` | 16278 | 9 | `requireOwnerContext_` `runReconciliation_` `setVerifiedAuth_` | `onOpen` |
| `menuRevokePublicSharing` | 15294 | 57 | `docsFolderName_` `requireOwnerContext_` `setVerifiedAuth_` | `onOpen` |
| `menuRunBackupNow` | 15269 | 13 | `backupFolderName_` `ensureBackupTrigger_` `requireOwnerContext_` `runBackupNow_` `setVerifiedAuth_` | `onOpen` |
| `menuVerifyMasterTemplate` | 16092 | 45 | `requireOwnerContext_` | `onOpen` |
| `mergeConfigValues` | 17332 | 36 | `mergeConfigValuesLocked_` `requireAuth_` `withStockLock_` | `_catBarra` `_cfgPickBarra` `_wireSimilarGroups` `processMovementInner_` |
| `mergeConfigValuesLocked_` | 17369 | 61 | `auditLog_` `ensureArchiveHistorySheet_` `refreshOrDefer_` `rewriteArchiveColumn_` `writeConfigColumn_` | `applyDataQualityFixLocked_` `mergeConfigValues` |
| `mergeLocations` | 16878 | 9 | `mergeLocationsLocked_` `requireAuth_` `withStockLock_` | `_locBarra` `processMovementInner_` |
| `mergeLocationsLocked_` | 16916 | 100 | `auditLog_` `ensureArchiveHistorySheet_` `reapuntarColumna_` `refreshOrDefer_` `rewriteArchiveColumn_` `writeConfigColumns_` | `applyDataQualityFixLocked_` `mergeLocations` |
| `modifyMovement` | 19694 | 9 | `modifyMovementLocked_` `requireAuth_` `requirePerm_` `withStockLock_` | `_propagarALaEntrada` `modifyMovementLocked_` `processMovementInner_` `saveEditMov` |
| `modifyMovementLocked_` | 19704 | 320 | `adjustDirection_` `adminNotifyEmail_` `auditLog_` `basicApagado_` `canSeeCosts_` `cleanDisplay_` `companySettings_` `cuentaComoAjuste_` `findMovementById_` `findTrashedById_` `getMaterialId` `loadConfig` `modifyMovement` `normalizeString` `padRow_` `parseArchiveRow` `readWidth_` `refreshOrDefer_` `stockAfterParaIds_` `textSafeRow_` | `modifyMovement` |
| `mostrarEnlaceDeLaApp_` | 15111 | 7 | `avisoDeEnlaceEnTexto_` `pintarEnlaceEnVentana_` | `menuActivateWebApp` `menuOpenApp` |
| `moveLocationContents` | 6777 | 110 | `addMovementsBatch_` `auditLog_` `normalizeString` `requireAuth_` | `_vacSubmit` `processMovementInner_` |
| `movementIdStatus_` | 11580 | 22 | — | `adminAction_` |
| `movementValues_` | 6311 | 8 | `historyValues_` | `addMovementsBatch_` `getCurrentStockForItem` `getOutstandingBySite` `undoMoveBatch` |
| `moverDependencias_` | 17865 | 125 | `getMaterialId` `normalizeString` `textSafeRow_` | `manageMaterialLocked_` |
| `moverReservasDeTraslados_` | 10409 | 119 | `auditLog_` `ensureMaterialLocksSheet_` `normalizeString` `textCell_` | `addMovementsBatch_` `undoMoveBatch` |
| `movimientosEditados_` | 12991 | 21 | — | `undoImport` |
| `newMovId_` | 587 | 5 | — | `uniqueMovId_` |
| `newRequestId_` | 13721 | 3 | — | `addMovementsBatch_` `archiveOldMovements` `commitImport` `getInitialData` `importDriveFileIntoFolder_` `logClientError` `processMovement` `reassignMaterial` `resolveOwnFile_` `runBackupNow_` `tirarALaPapeleraDeDrive_` `undoMoveBatch` `writeConfigColumns_` |
| `normalizeString` | 3216 | 16 | — | `addMovementsBatch_` `anotarRotulo_` `buildStockSnapshot_` `calculateStock` `checkDuplicateInValues_` `checkDuplicateMovement_` `dqFillGapLocked_` `getActiveLocksMap_` `getCurrentStockForItem` `getLegacyMaterialId` `getMaterialId` `getMaterialLocksUncached_` `getOutstandingBySite` `loQueCrearia_` `lockMaterial` `manageMaterialLocked_` `mapaDeUbicaciones_` `modifyMovementLocked_` `moveLocationContents` `moverDependencias_` `moverReservasDeTraslados_` `processMovementInner_` `reassignMaterial` `refreshDerivedSheets_` `reservedQtyFromRacks_` `resumenDeImportacion_` `runDataQualityScan` `squashKey_` `sugerirUbicacion_` `undoMoveBatch` |
| `notasPorHoja_` | 1120 | 9 | — | `aplicarFormatoEstandar_` |
| `notifyAdminOfError_` | 13810 | 47 | `adminNotifyEmail_` `basicApagado_` `companySettings_` `escHtml_` | `logError_` |
| `numeroDeFichero_` | 12012 | 12 | — | `leerFilasDelFichero_` |
| `oauthCfg_` | 1913 | 4 | — | `getInitialData` `handleOAuthCallback_` |
| `onEdit` | 14219 | 70 | `basicApagado_` | — |
| `onOpen` | 14083 | 82 | `basicApagado_` `companySettings_` `createStartHereSheet_` `menuActivateWebApp` `menuArchivarAhora` `menuCheckInstallation` `menuNormalizeStatus` `menuOpenApp` `menuOrganizeDrive` `menuPrepareMasterTemplate` `menuProbarArchivado` `menuReconcile` `menuRevokePublicSharing` `menuRunBackupNow` `menuVerifyMasterTemplate` `showSetupWizardDialog` | — |
| `onSelectionChange` | 14178 | 23 | `basicApagado_` `companySettings_` | — |
| `organizeDriveFolders_` | 731 | 31 | `backupFolderName_` `docsFolderName_` `feedbackFolderName_` `getMasterFolder_` | `menuOrganizeDrive` `saveSetupWizard` |
| `packKey_` | 7423 | 3 | — | `readPacks_` |
| `packMath_` | 7534 | 15 | `roundQty_` | — |
| `padRow_` | 631 | 5 | — | `archiveOldMovements` `ensureTrashSheet_` `findMovementById_` `manageMaterialLocked_` `modifyMovementLocked_` |
| `parseArchiveRow` | 3801 | 57 | `tipoDeMovimiento_` | `addMovementsBatch_` `dailyReportMovements_` `getInitialData` `loadOlderHistory` `manageMaterialLocked_` `modifyMovementLocked_` `parsedHistoryMovements_` `refreshDerivedSheets_` |
| `parsedHistoryMovements_` | 6331 | 13 | `historyValues_` `parseArchiveRow` | `getInitialData` |
| `parseEmailsBatch_` | 20158 | 90 | `geminiFetch_` | `scanGmailForDeliveries` |
| `parseEmailTextAsIncoming_` | 20252 | 104 | `geminiModels_` | — |
| `parseImportFile` | 12278 | 71 | `importacionConHuella_` `leerFilasDelFichero_` `loQueCrearia_` `requireAuth_` `resumenDeImportacion_` | `_parseImportSheet` `processMovementInner_` |
| `parseIncomingEmail` | 19534 | 140 | `geminiErrorText_` `geminiFetch_` `incomingDateMode_` `loadConfig` `requireAuth_` `requireQuota_` | `processMovementInner_` `runEmailImport` |
| `photosToDocPdf_` | 11397 | 111 | `basicNiega_` | `uploadDocGroups_` |
| `pintarEnlaceEnVentana_` | 15054 | 48 | `escHtml_` | `mostrarEnlaceDeLaApp_` |
| `pollLogin` | 2467 | 11 | `makeSessionToken_` `requireQuota_` | `_startGoogleLogin` |
| `processMovement` | 4386 | 34 | `bumpDataStamp_` `classifyErrorSeverity_` `getUserRole` `logError_` `newRequestId_` `processMovementInner_` `requireQuota_` `setVerifiedAuth_` | `_acWrite` `_aiRemoveKey` `_aiSaveKey` `_backupNow` `_catBarra` `_cfgAddValue` `_cfgCall` `_cfgPickBarra` `_cierreDeTanda` `_clearErrorLog` `_commitImport` `_dismissSysCard` `_doDeleteIncomingItem` `_doDeleteMovementRow` `_doUnlockMany` `_eiSave` `_guardarPrecio` `_guardarUsuario_` `_handleRackPhotoFileChange` `_initMultiMatSection` `_loadAiStatus` `_loadBackupStatus` `_loadDailyReport` `_loadImportHistory` `_loadMatList` `_loadMovIdStatus` `_loadMoves` `_loadOlderHistoryClicked` `_loadSettings` `_loadSpaceUsage` `_loadTrash` `_loadUsersTable` `_locBarra` `_locMarkDirty` `_packSave` `_packsPanelAdd` `_packsPanelDelete` `_packsPanelEdit` `_parseImportSheet` `_pmDirAdd` `_pmDirDelete` `_propagarALaEntrada` `_quitarFotoDeEstante` `_rebuildStockNow` `_refrescarErrorLog` `_renderPmDirectoryTab` `_reportClientError` `_runDataCheck` `_saveArchiveCutoff` `_saveCompanyProfile` `_saveDailyReport` `_savePermSwitch` `_saveWarehouseRoleLabel` `_sendDailyReportNow` `_spotMovementRows` `_submitAttachmentYa` `_tandaPaso` `_toggleBackup` `_undoImport` `_wireSimilarGroups` `deleteUserPermanently` `finishColEdit` `resetColEdit` `runEmailImport` `saveIncomingItem` `saveMonitorSettings` `submitLockMaterial` `submitMultiEntry` `submitMultiExit` `submitReassign` |
| `processMovementInner_` | 4421 | 266 | `addIncoming` `addMovementsBatch_` `addMultiEntry` `addMultiExit` `addUser` `adminAction_` `applyDataQualityFix` `clearErrorLog` `commitImport` `deleteIncoming` `deleteMaterialPack` `deleteMovements` `deleteRackPhoto` `deleteUserRow` `dismissSystemCard` `getAiStatus` `getBackupStatus` `getDailyReportSettings` `getErrorLog` `getMaterialId` `getMaterialPacks` `getPmDirectory` `getSettings` `getSpaceUsage` `getUsers` `listImports` `listMaterials` `loadOlderHistory` `lockMaterial` `logClientError` `manageMaterial` `managePmDirectory` `mergeConfigValues` `mergeLocations` `modifyMovement` `moveLocationContents` `normalizeString` `parseImportFile` `parseIncomingEmail` `reassignMaterial` `refreshDerivedSheetsSafely_` `removeUser` `requireAuth_` `runBackupOnDemand` `runDataQualityScan` `saveColumnPrefs` `saveCompanyProfile` `saveDailyReportSettings` `saveLocationLayout` `saveMaterialPack` `sendDailyReportNow` `setAiKey` `setBackupEnabled` `setMaterialPrice` `setMonitoredMaterials` `setRolePerms` `setWarehouseRoleLabel` `undoImport` `undoMoveBatch` `unlockMaterial` `unlockMaterials` `updateConfig` `updateDocument_` `updateIncoming` `updateMinStockBulk` `updateUser` `uploadRackPhoto` | `processMovement` |
| `protegerConAviso_` | 1158 | 8 | — | `aplicarFormatoEstandar_` |
| `pruneErrorLog_` | 13875 | 20 | — | `getErrorLog` |
| `pruneOldBackups_` | 8571 | 9 | — | `runBackupNow_` |
| `publicCompany_` | 683 | 4 | `companySettings_` | `getInitialData` `getSettings` `saveCompanyProfile` |
| `pulse` | 16397 | 24 | `dataStamp_` `getUserRole` `heartbeat` | `_pulseOnce` `_pulseSchedule` |
| `readPacks_` | 7427 | 29 | `packKey_` `roundQty_` | `getInitialData` `getMaterialPacks` |
| `readWidth_` | 653 | 3 | — | `ensureArchiveHistorySheet_` `ensureTrashSheet_` `findMovementById_` `modifyMovementLocked_` |
| `reapuntarColumna_` | 16903 | 12 | — | `mergeLocationsLocked_` |
| `reassignMaterial` | 6888 | 189 | `_soltarCandadoPorReasignacion_` `addMovementsBatch_` `auditLog_` `cleanDisplay_` `getActiveLocksMap_` `getMaterialId` `loadConfig` `logError_` `newRequestId_` `normalizeString` `requireAuth_` | `processMovementInner_` `submitReassign` |
| `recordTermsAcceptance_` | 14859 | 12 | — | `saveSetupWizard` |
| `redirectUri_` | 2254 | 5 | `savedWebAppUrl_` | `getInitialData` `handleOAuthCallback_` |
| `refreshDerivedSheets_` | 9618 | 454 | `anotarRotulo_` `aplicarAEstantes_` `auditLog_` `describeMatIdFixes_` `ensureArchiveHistorySheet_` `ensureWasteSheet_` `getMaterialId` `historyValues_` `normalizeString` `parseArchiveRow` `round2_` `textCell_` `textSafeRow_` | `addMovementsBatch_` `deleteMovements` `refreshDerivedSheetsSafely_` `refreshOrDefer_` `runReconciliation_` `saveSetupWizard` `undoImport` `undoMoveBatch` |
| `refreshDerivedSheetsSafely_` | 5050 | 14 | `_clearRefreshPending_` `refreshDerivedSheets_` | `getInitialData` `processMovementInner_` |
| `refreshOrDefer_` | 4949 | 17 | `_clearRefreshPending_` `refreshDerivedSheets_` | `dqFillGapLocked_` `manageMaterialLocked_` `mergeConfigValuesLocked_` `mergeLocationsLocked_` `modifyMovementLocked_` `updateConfig` |
| `refreshPending_` | 5066 | 5 | — | `getInitialData` |
| `registrarAccesoDenegado_` | 2559 | 36 | `auditLog_` `throttle_` | `requireAuth_` |
| `removedLocations_` | 17198 | 15 | — | `saveLocationLayout` |
| `removeStartHereSheet_` | 14872 | 6 | — | `saveSetupWizard` |
| `removeUser` | 16726 | 24 | `auditLog_` `basicNiega_` `requireAuth_` | `adminAction_` `processMovementInner_` `toggleSelectedUsers` |
| `removeUser_` | 11674 | 4 | `limpiarUsuarioDeConfig_` | `adminAction_` |
| `renameCategoryColumn_` | 17524 | 6 | `rewriteArchiveColumn_` | `updateConfig` |
| `renamedAppFolders_` | 1890 | 15 | `backupFolderName_` `docsFolderName_` `feedbackFolderName_` `masterFolderName_` | `menuCheckInstallation` |
| `renameIncomingCategory_` | 17505 | 18 | `textCell_` | `updateConfig` |
| `renombrarCabeceras_` | 1312 | 14 | — | `ensureCoreSheets_` |
| `reportIssue` | 13973 | 71 | `auditLog_` `companySettings_` `feedbackFolderName_` `getOrCreateFolder_` `getUserRole` `loadConfig` `requireQuota_` `savedWebAppUrl_` `setVerifiedAuth_` | `submitReportIssue` |
| `requireAuth_` | 2632 | 48 | `basicApagado_` `registrarAccesoDenegado_` | `addMultiEntry` `addMultiExit` `addUser` `applyDataQualityFix` `clearErrorLog` `commitImport` `deleteMaterialPack` `deleteMovements` `deleteRackPhoto` `deleteUserRow` `dismissSystemCard` `getAiStatus` `getBackupStatus` `getDailyReportSettings` `getErrorLog` `getMaterialLocks` `getMaterialPacks` `getOutstandingBySite` `getPmDirectory` `getRackPhotos` `getSettings` `getSpaceUsage` `getUsers` `importDriveFileIntoFolder_` `listImports` `listMaterials` `loadConfig` `loadOlderHistory` `lockMaterial` `logClientError` `manageMaterial` `manageMaterialLocked_` `managePmDirectory` `mergeConfigValues` `mergeLocations` `modifyMovement` `moveLocationContents` `parseImportFile` `parseIncomingEmail` `processMovementInner_` `reassignMaterial` `removeUser` `runBackupOnDemand` `runDataQualityScan` `saveBasicIdentity` `saveColumnPrefs` `saveCompanyProfile` `saveDailyReportSettings` `saveLocationLayout` `saveMaterialPack` `saveSetupWizard` `scanGmailForDeliveries` `sendDailyReportNow` `setAiKey` `setBackupEnabled` `setMaterialPrice` `setMonitoredMaterials` `setRolePerms` `setWarehouseRoleLabel` `undoImport` `undoMoveBatch` `unlockMaterial` `unlockMaterials` `updateConfig` `updateMinStockBulk` `updateUser` `uploadRackPhoto` |
| `requireOwnerContext_` | 2823 | 21 | `basicApagado_` | `archiveOldMovementsTrigger` `checkDeploymentReady` `dailyBackupTrigger` `dailyCheckinTrigger` `dailyReportTrigger` `diagnoseApp_` `menuActivateWebApp` `menuArchivarAhora` `menuNormalizeStatus` `menuPrepareMasterTemplate` `menuProbarArchivado` `menuReconcile` `menuRevokePublicSharing` `menuRunBackupNow` `menuVerifyMasterTemplate` `saveSetupWizard` `saveWebAppUrl` `showSetupWizardDialog` `testGemini_` |
| `requirePerm_` | 2802 | 13 | `adminNotifyEmail_` `rolePerms_` | `deleteMaterialPack` `deleteMovements` `manageMaterial` `modifyMovement` `saveMaterialPack` `setMaterialPrice` `undoMoveBatch` `updateConfig` |
| `requireQuota_` | 2448 | 16 | `throttle_` | `addIncoming` `deleteIncoming` `getIncoming` `getInitialData` `getMonitoredMaterials` `getOutstandingBySite` `getSetupState` `parseIncomingEmail` `pollLogin` `processMovement` `reportIssue` `resolveOwnFile_` `updateIncoming` |
| `reservedQtyFromRacks_` | 4036 | 11 | `normalizeString` | `addMovementsBatch_` `applyReservationsAndFinalize_` `getCurrentStockForItem` |
| `resolveOwnFile_` | 1781 | 26 | `getUserRole` `isFileWithinAppFolder_` `logError_` `newRequestId_` `requireQuota_` `setVerifiedAuth_` | `getPrivateFileData` `getPrivateFileThumbnail` |
| `resumenDeImportacion_` | 12386 | 19 | `hash32_` `normalizeString` | `commitImport` `parseImportFile` |
| `revisarConfigFila2_` | 3189 | 26 | — | `menuCheckInstallation` |
| `revisarUsuarios_` | 2998 | 38 | `adoptarUsuarioDeConfig_` `ensureUsersSheet_` | `menuCheckInstallation` |
| `rewriteArchiveColumn_` | 17462 | 35 | `textCell_` | `dqFillGapLocked_` `manageMaterialLocked_` `mergeConfigValuesLocked_` `mergeLocationsLocked_` `renameCategoryColumn_` |
| `richTextForDocLinks_` | 11147 | 16 | — | `addMovementsBatch_` `updateDocument_` |
| `rolePerms_` | 2734 | 10 | — | `canSeeCosts_` `getInitialData` `requirePerm_` |
| `round2_` | 3330 | 3 | — | `addMovementsBatch_` `refreshDerivedSheets_` `setMaterialPrice` |
| `round6_` | 3362 | 3 | — | `addMovementsBatch_` |
| `roundQty_` | 7414 | 5 | — | `packMath_` `readPacks_` `saveMaterialPack` |
| `runBackupNow_` | 8344 | 97 | `adminNotifyEmail_` `auditLog_` `backupFolderName_` `getOrCreateFolder_` `loadConfig` `logError_` `newRequestId_` `pruneOldBackups_` `writeConfigSnapshot_` | `dailyBackupTrigger` `menuRunBackupNow` `runBackupOnDemand` |
| `runBackupOnDemand` | 8923 | 7 | `basicNiega_` `requireAuth_` `runBackupNow_` | `_backupNow` `processMovementInner_` |
| `runCheckin_` | 9003 | 92 | `basicApagado_` `companySettings_` `escHtml_` `loadConfig` | `dailyCheckinTrigger` |
| `runDailyReport_` | 9332 | 55 | `basicApagado_` `companySettings_` `dailyReportHtml_` `dailyReportMovements_` `dailyReportRecipients_` `dailyReportSettings_` `diaDelInforme_` `fechaUS_` `userDirectory_` | `dailyReportTrigger` `sendDailyReportNow` |
| `runDataQualityScan` | 18871 | 475 | `auditLog_` `dqDigitsOf_` `dqEditDistance_` `dqId_` `dqReadRows_` `getMaterialId` `loadConfig` `normalizeString` `requireAuth_` `squashKey_` `tipoDeMovimiento_` | `_runDataCheck` `processMovementInner_` |
| `runReconciliation_` | 13246 | 4 | `refreshDerivedSheets_` | `adminAction_` `menuReconcile` |
| `safeStr_` | 3320 | 5 | — | `getIncoming` |
| `saldarEstantes_` | 4273 | 34 | — | `applyReservationsAndFinalize_` `buildStockSnapshot_` `getCurrentStockForItem` |
| `sanitizeErrorContext_` | 13710 | 10 | — | `logError_` |
| `saveAvgCostUpdates_` | 11742 | 32 | `getMaterialId` `textCell_` | `addMovementsBatch_` `setMaterialPrice` |
| `saveBasicIdentity` | 300 | 24 | `basicApagado_` `getUserRole` `requireAuth_` `setVerifiedAuth_` | `_quienGuardar` |
| `saveColumnPrefs` | 17039 | 23 | `auditLog_` `requireAuth_` | `finishColEdit` `processMovementInner_` `resetColEdit` |
| `saveCompanyProfile` | 17070 | 40 | `auditLog_` `companySettings_` `docsFolderName_` `getOrCreateFolder_` `publicCompany_` `requireAuth_` `trashFileQuietly_` | `_saveCompanyProfile` `processMovementInner_` |
| `saveDailyReportSettings` | 9508 | 24 | `auditLog_` `ensureDailyReportTrigger_` `getDailyReportSettings` `requireAuth_` | `_saveDailyReport` `processMovementInner_` |
| `savedWebAppUrl_` | 2219 | 3 | — | `invitarUsuario_` `redirectUri_` `reportIssue` |
| `saveLocationLayout` | 17141 | 53 | `auditLog_` `forgetRackPhotos_` `locationBlockReason_` `locationUsage_` `removedLocations_` `requireAuth_` `writeConfigColumns_` | `_locMarkDirty` `processMovementInner_` |
| `saveMaterialPack` | 7465 | 38 | `auditLog_` `ensurePacksSheet_` `requireAuth_` `requirePerm_` `roundQty_` `textSafeRow_` | `_packSave` `_packsPanelAdd` `_packsPanelEdit` `processMovementInner_` |
| `saveSetupWizard` | 1327 | 138 | `auditLog_` `companySettings_` `docsFolderName_` `ensureBackupTrigger_` `ensureCheckinTrigger_` `ensureCoreSheets_` `ensureUsersSheet_` `folderPrefixFor_` `getOrCreateFolder_` `organizeDriveFolders_` `recordTermsAcceptance_` `refreshDerivedSheets_` `removeStartHereSheet_` `requireAuth_` `requireOwnerContext_` `setVerifiedAuth_` `textCell_` `writeConfigColumn_` `writeConfigColumns_` | `wizFinish` |
| `saveWebAppUrl` | 14964 | 23 | `requireOwnerContext_` | `selfActivateWebApp_` |
| `scanGmailForDeliveries` | 20080 | 75 | `basicNiega_` `isGmailScanEnabled` `parseEmailsBatch_` `requireAuth_` | — |
| `selfActivateWebApp_` | 15136 | 96 | `_findWebAppDeploymentId_` `_scriptApiRequest_` `auditLog_` `idDeDespliegue_` `saveWebAppUrl` | `menuActivateWebApp` |
| `sendBatchNotifyEmail_` | 6517 | 50 | `basicApagado_` `companySettings_` | `addMovementsBatch_` |
| `sendDailyReportNow` | 9535 | 11 | `dailyReportRecipients_` `dailyReportSettings_` `requireAuth_` `runDailyReport_` | `_sendDailyReportNow` `processMovementInner_` |
| `sendPmGroupedEmails_` | 10202 | 41 | `basicApagado_` `companySettings_` `displayName` `getPmDirectory` | `addMultiEntry` |
| `serverSecret_` | 2229 | 6 | — | `makeSessionToken_` `menuCheckInstallation` `verifySessionToken_` |
| `setAiKey` | 2075 | 110 | `auditLog_` `basicNiega_` `geminiErrorText_` `geminiFetch_` `requireAuth_` | `_aiRemoveKey` `_aiSaveKey` `processMovementInner_` |
| `setBackupEnabled` | 8898 | 20 | `auditLog_` `backupEnabled_` `basicNiega_` `dailyBackupTrigger` `ensureBackupTrigger_` `requireAuth_` | `_toggleBackup` `processMovementInner_` |
| `setMaterialPrice` | 11818 | 41 | `auditLog_` `canSeeCosts_` `cleanDisplay_` `getMaterialId` `loadConfig` `requireAuth_` `requirePerm_` `round2_` `saveAvgCostUpdates_` | `_guardarPrecio` `processMovementInner_` |
| `setMonitoredMaterials` | 20462 | 12 | `requireAuth_` | `processMovementInner_` `saveMonitorSettings` |
| `setRolePerms` | 2745 | 11 | `auditLog_` `basicNiega_` `requireAuth_` | `_savePermSwitch` `processMovementInner_` |
| `setVerifiedAuth_` | 2520 | 1 | — | `archiveOldMovementsTrigger` `dailyBackupTrigger` `dailyReportTrigger` `diagnoseApp_` `getInitialData` `getOutstandingBySite` `menuActivateWebApp` `menuArchivarAhora` `menuNormalizeStatus` `menuProbarArchivado` `menuReconcile` `menuRevokePublicSharing` `menuRunBackupNow` `processMovement` `reportIssue` `resolveOwnFile_` `saveBasicIdentity` `saveSetupWizard` |
| `setWarehouseRoleLabel` | 2766 | 10 | `auditLog_` `requireAuth_` `warehouseRoleLabel_` | `_saveWarehouseRoleLabel` `processMovementInner_` |
| `sheetLink_` | 14679 | 4 | — | `createStartHereSheet_` |
| `shortStockTag_` | 4898 | 10 | — | `addMovementsBatch_` |
| `showSetupWizardDialog` | 14885 | 21 | `explainDialogPermission_` `requireOwnerContext_` | `onOpen` |
| `spaceEstimate_` | 8703 | 70 | — | `getSpaceUsage` |
| `squashKey_` | 18845 | 3 | `normalizeString` | `runDataQualityScan` |
| `statusForMoveType_` | 16146 | 11 | — | `addMovementsBatch_` `menuNormalizeStatus` |
| `stockAfterParaIds_` | 4989 | 38 | `applyReservationsAndFinalize_` `buildStockFromDerivedSheets_` `getActiveLocksMap_` | `manageMaterialLocked_` `modifyMovementLocked_` |
| `sugerirUbicacion_` | 5248 | 9 | `distanciaEdicion_` `normalizeString` | `addMovementsBatch_` |
| `sysDismissedSet_` | 13506 | 9 | `sysDismissKey_` | `getSystemActivity_` |
| `sysDismissKey_` | 13502 | 3 | — | `dismissSystemCard` `sysDismissedSet_` |
| `testGemini_` | 20064 | 15 | `geminiModel_` `geminiUrl_` `requireOwnerContext_` | — |
| `textCell_` | 3297 | 5 | — | `addUser` `addUser_` `auditLog_` `backfillMovementIds_` `lockMaterial` `logError_` `managePmDirectory` `menuNormalizeStatus` `moverReservasDeTraslados_` `refreshDerivedSheets_` `renameIncomingCategory_` `rewriteArchiveColumn_` `saveAvgCostUpdates_` `saveSetupWizard` `textSafeRow_` `updateConfig` `updateMinStockBulk` `updateMinStock_` `updateTruck_` `updateUser` `uploadRackPhoto` `writeConfigColumns_` `writeMovIdColumn_` |
| `textSafeRow_` | 3313 | 3 | `textCell_` | `addIncoming` `addMovementsBatch_` `borrarFilasEnTanda_` `escribirHojaCompleta_` `manageMaterialLocked_` `modifyMovementLocked_` `moverDependencias_` `refreshDerivedSheets_` `saveMaterialPack` `updateIncoming` `writeConfigSnapshot_` |
| `throttle_` | 2423 | 24 | — | `heartbeat` `registrarAccesoDenegado_` `requireQuota_` |
| `tipoDeMovimiento_` | 7191 | 9 | — | `buildStockSnapshot_` `getCurrentStockForItem` `getOutstandingBySite` `parseArchiveRow` `runDataQualityScan` |
| `tirarALaPapeleraDeDrive_` | 10848 | 30 | `basicApagado_` `isFileWithinAppFolder_` `logError_` `newRequestId_` | `deleteRackPhoto` `forgetRackPhotos_` `trashDroppedDocs_` `uploadRackPhoto` |
| `totalEnEstantes_` | 4261 | 5 | — | `applyMovementToSnapshot_` `applyReservationsAndFinalize_` `buildStockSnapshot_` `getCurrentStockForItem` |
| `totalesDelTablero_` | 10079 | 6 | — | `getInitialData` |
| `trashDroppedDocs_` | 10883 | 27 | `docIdSigueEnUso_` `docLinkFileId_` `tirarALaPapeleraDeDrive_` | `updateDocument_` |
| `trashFileQuietly_` | 17126 | 4 | — | `saveCompanyProfile` |
| `ubicacionDeLlegada_` | 5231 | 7 | `cuentaComoAjuste_` | `addMovementsBatch_` |
| `undoImport` | 13013 | 64 | `auditLog_` `borrarFilasEnTanda_` `esDeLaImportacion_` `movimientosEditados_` `refreshDerivedSheets_` `requireAuth_` `withStockLock_` | `_undoImport` `processMovementInner_` |
| `undoMoveBatch` | 13163 | 82 | `auditLog_` `borrarFilasEnTanda_` `buildStockSnapshot_` `getActiveLocksMap_` `getMaterialId` `logError_` `movementValues_` `moverReservasDeTraslados_` `newRequestId_` `normalizeString` `refreshDerivedSheets_` `requireAuth_` `requirePerm_` `withStockLock_` | `_vacDeshacerAhora` `processMovementInner_` |
| `uniqueMovId_` | 13304 | 8 | `newMovId_` | `addMovementsBatch_` `backfillMovementIds_` `dedupeMovementIds_` |
| `unlockMaterial` | 10625 | 65 | `auditLog_` `candadosDespues_` `requireAuth_` | `_doUnlockMaterial` `processMovementInner_` |
| `unlockMaterials` | 10707 | 43 | `auditLog_` `candadosDespues_` `requireAuth_` | `_doUnlockMany` `processMovementInner_` |
| `updateConfig` | 17561 | 185 | `archiveOldMovements` `auditLog_` `cleanDisplay_` `ensureArchiveHistorySheet_` `ensureArchiveTrigger_` `refreshOrDefer_` `renameCategoryColumn_` `renameIncomingCategory_` `requireAuth_` `requirePerm_` `textCell_` `withStockLock_` | `_cfgAddValue` `_cfgCall` `_saveArchiveCutoff` `processMovementInner_` |
| `updateDocument_` | 10912 | 83 | `richTextForDocLinks_` `trashDroppedDocs_` `uploadDocGroups_` `uploadFiles_` | `processMovementInner_` |
| `updateIncoming` | 18726 | 51 | `cleanDisplay_` `ensureIncomingSheet_` `getUserRole` `incomingDateCell_` `incomingDateMode_` `incomingStatus_` `requireQuota_` `textSafeRow_` `uploadIncomingDoc_` `withStockLock_` | `_alsoArrivedSave` `processMovementInner_` `saveIncomingItem` |
| `updateMinStock_` | 11679 | 12 | `textCell_` | `adminAction_` |
| `updateMinStockBulk` | 11697 | 32 | `auditLog_` `requireAuth_` `textCell_` | `processMovementInner_` `saveMonitorSettings` |
| `updateTruck_` | 11603 | 13 | `textCell_` | `adminAction_` |
| `updateUser` | 16662 | 63 | `auditLog_` `basicNiega_` `requireAuth_` `textCell_` | `_guardarUsuario_` `processMovementInner_` `toggleSelectedUsers` |
| `uploadDocGroups_` | 11328 | 66 | `docsFolderName_` `getOrCreateFolder_` `importDriveFileIntoFolder_` `photosToDocPdf_` | `addMovementsBatch_` `updateDocument_` |
| `uploadFiles_` | 11164 | 19 | `docsFolderName_` `getOrCreateFolder_` | `addMovementsBatch_` `updateDocument_` `uploadIncomingDoc_` |
| `uploadIncomingDoc_` | 18716 | 9 | `uploadFiles_` | `addIncoming` `updateIncoming` |
| `uploadRackPhoto` | 11042 | 55 | `auditLog_` `basicNiega_` `docLinkFileId_` `docsFolderName_` `ensureRackPhotosSheet_` `getOrCreateFolder_` `requireAuth_` `textCell_` `tirarALaPapeleraDeDrive_` | `_handleRackPhotoFileChange` `processMovementInner_` |
| `userDirectory_` | 16477 | 19 | — | `getInitialData` `runDailyReport_` |
| `verifySessionToken_` | 2296 | 12 | `serverSecret_` | `getUserRole` |
| `warehouseRoleLabel_` | 2761 | 4 | — | `getInitialData` `setWarehouseRoleLabel` |
| `withStockLock_` | 4814 | 8 | — | `addIncoming` `applyDataQualityFix` `backfillMovementIds_` `deleteIncoming` `deleteMovements` `manageMaterial` `mergeConfigValues` `mergeLocations` `modifyMovement` `undoImport` `undoMoveBatch` `updateConfig` `updateIncoming` |
| `writeConfigColumn_` | 1469 | 3 | `writeConfigColumns_` | `commitImport` `mergeConfigValuesLocked_` `saveSetupWizard` |
| `writeConfigColumns_` | 1519 | 99 | `logError_` `newRequestId_` `textCell_` | `commitImport` `mergeLocationsLocked_` `saveLocationLayout` `saveSetupWizard` `writeConfigColumn_` |
| `writeConfigSnapshot_` | 8508 | 62 | `textSafeRow_` | `runBackupNow_` |
| `writeMovIdColumn_` | 13316 | 12 | `ensureArchiveWidth_` `textCell_` | `addMovementsBatch_` `archiveOldMovements` |

## Navegador — `Index_v3_fixed.html`

| función | línea | líneas | llama a | la llaman |
|---|---:|---:|---|---|
| `_abrirCamposMas` | 13976 | 4 | `_plegarCamposSinUso` | — |
| `_accountSwitcherHtml` | 35222 | 12 | — | `_showAccessDeniedScreen` `_showGoogleSignIn` |
| `_activeTab` | 10089 | 7 | — | `renderAll` `submitReportIssue` |
| `_acWrite` | 15204 | 59 | `_btnBusy` `_btnReset` `_busyDelay` `_humanErr` `_isBusyError` `_marcarAplazable` `_progStep` `_wqPump` `processMovement` `showToast` | `_alsoArrivedSave` `_doUnlockMaterial` `_dqApply` `_emptyTrash` `_emptyTrashSeguir` `_fillMovIds` `_matCall` `_rehacerReserva` `_restoreMovement` `_vacDeshacerAhora` `_vacSubmit` `saveEditMov` `toggleSelectedUsers` |
| `_addRejectedFileChip` | 25808 | 13 | `_updateDocPhotoCount` | `_handlePhotoFiles` |
| `_aiRemoveKey` | 20429 | 13 | `_h` `_loadAiStatus` `_showConfirm` `processMovement` `setAiKey` `showToast` | `_drawAiBox` |
| `_aiSaveKey` | 20383 | 36 | `_btnBusy` `_btnDone` `_h` `_loadAiStatus` `processMovement` `setAiKey` `showToast` | `_aiShowForm` |
| `_aiSetupFromEmail` | 20423 | 5 | `closeModal` `openSettingsModal` | `runEmailImport` |
| `_aiShowForm` | 20362 | 20 | `_aiSaveKey` `_loadAiStatus` | `_drawAiBox` |
| `_ajustesAbiertos` | 18414 | 4 | — | `_refrescarAjustesAbiertos` |
| `_alertasDeStock` | 10171 | 51 | — | `_monPintarResumen` `renderStats` |
| `_alsoArrivedCandidates` | 34220 | 17 | `_incMatchesMove` `_incStillPending` | `_offerAlsoArrived` |
| `_alsoArrivedClose` | 34272 | 5 | — | `_alsoArrivedSave` |
| `_alsoArrivedSave` | 34278 | 47 | `_acWrite` `_alsoArrivedClose` `_h` `_progFinLlegadas` `_progStart` `_reloadWhenIdle` `renderAll` `updateIncoming` | — |
| `_anchoDeclarado` | 8421 | 6 | — | `_fijarMinTabla` |
| `_anclaDeAviso` | 27392 | 4 | `_anclaDeCampo` | `_ranuraDeUbicacion` |
| `_anclaDeCampo` | 26311 | 4 | — | `_anclaDeAviso` `_cfgHintFor` `_maybeOfferCfgAdd` |
| `_announceSystemActivity` | 36064 | 20 | `_renderSysDeck` `_renderTodoDeck` `_sysRutina` | `loadDataFromGoogle` |
| `_aplicarCandados` | 28236 | 10 | `_rebuildLocksIndex` | `_doUnlockMany` `_doUnlockMaterial` |
| `_aplicarStockDelServidor` | 9795 | 26 | `renderAll` | `_doDeleteMovementRow` `_propagarALaEntrada` `_vacSubmit` `saveEditMov` `submitMultiEntry` `submitMultiExit` `submitReassign` |
| `_applyAiResultToEntryModal` | 34556 | 35 | `checkStock` `updateLocTotal` `updateMatList` `updateNotifyPreview` | `aiExtractFromModal` |
| `_applyAiResultToIncomingModal` | 34621 | 21 | — | `aiExtractFromIncoming` |
| `_applyCfgChangeLocally` | 23634 | 59 | `_renderSettingsTab` `loadDataFromGoogle` `refreshCategoryDropdowns` `refreshDropdowns` | `_cfgCall` |
| `_applyColumnPrefs` | 8323 | 1 | `renderColHead` | `_applyData` |
| `_applyData` | 35771 | 37 | `_applyColumnPrefs` `_applyWarehouseRoleLabel` `_ordenarCatalogos` `_quienPreguntar` `_rebuildLocksIndex` `_refreshOpenRackDrawer` | `loadDataFromGoogle` |
| `_applyExitMatSuggest` | 17692 | 11 | `autoFillExitMatRows` `syncExitRackAvail` | — |
| `_applyIncomingSuggest` | 16492 | 34 | `_checkPriceChange` `_fillSharedFromData` `_fillSharedFromHistory` `syncMatLineQty` | `_clickIncomingSuggest` |
| `_applyMatChangeLocally` | 24498 | 31 | `_filterMatList` | `_matCall` |
| `_applyMergeLocally` | 23096 | 30 | `refreshDropdowns` | `_catBarra` `_cfgPickBarra` `_wireSimilarGroups` |
| `_applyMorningGreeting` | 34396 | 6 | `_timeOfDayGreeting` | `showMorningPopup` |
| `_applyMoveMaterial` | 29803 | 66 | `_soleRackFor` `_syncAdjustCount` `_syncMoveMatTotal` `_updateMoveSubmitState` `checkStock` `renderTransferLocPicker` `syncExitMatTotal` `syncExitRackAvail` `syncMatLineQty` `updateExitMatNameList` `updateMatLineNameList` `updateMultiExitTotal` `updateMultiMatTotal` `validateTransferRows` | `_moveTypeBarClick` |
| `_applyRowMode` | 7782 | 15 | `_rowModeHint` | `_clearRowModes` `_mountRowMode` `setRowMode` |
| `_applyStockSuggest` | 17273 | 15 | `_ayudaDeNombres` `_fillSharedFromHistory` | — |
| `_applySysActSpot` | 18936 | 10 | — | `_renderSystemTab` |
| `_applyWarehouseRoleLabel` | 35863 | 4 | — | `_applyData` `_saveWarehouseRoleLabel` |
| `_arrastrarParaOrdenar` | 25736 | 46 | — | `addDocGroup` |
| `_attachMatLocQtyListener` | 16223 | 4 | `syncMatLineQty` | `addLocRowMat` |
| `_avatarColor` | 39171 | 5 | — | `_setAccountIdentity` |
| `_avisarUbicacion` | 27431 | 89 | `_btnBusy` `_btnLabel` `_cfgAddValue` `_comoSeGuarda` `_he` `_quitarAvisoUbic` `_ranuraDeUbicacion` `_ubicacionesConocidas` `showToast` | `_avisarUbicacionAlParar` |
| `_avisarUbicacionAlParar` | 27538 | 10 | `_avisarUbicacion` `_quitarAvisoUbic` | — |
| `_avisoDeAntiguedad` | 39533 | 22 | `_mesesDesde` | `openEditMovModal` |
| `_ayudaDeNombres` | 17234 | 4 | `_sugAbrir` `_sugCerrar` | `_applyStockSuggest` `_checkStockSuggest` `_fueraAplicar` `_fueraOrigenAuto` `_fueraSugerir` `setModalType` |
| `_backupNow` | 20758 | 14 | `_btnBusy` `_btnDone` `_btnReset` `_h` `_loadBackupStatus` `processMovement` `runBackupOnDemand` `showToast` | `_drawBackupBox` |
| `_barraArriba` | 35878 | 38 | `_medirBarras` | `_checkVersionMatch` `_connDatosAlDia` `setConnStatus` |
| `_barraMarcados` | 21855 | 141 | `_escAttr` `_he` `_vigilarGuardar` | `_catBarra` `_cfgPickBarra` `_locBarra` `_matBarra` `_pmDirBarra` |
| `_basicApagarAjuste` | 38333 | 7 | `_basicApagarZona` `_basicEncenderZona` | `_pintarAjustes` |
| `_basicApagarSecciones` | 37734 | 6 | `_basicApagarZona` | `_renderSystemTab` |
| `_basicApagarZona` | 37666 | 20 | `_proPitch` | `_basicApagarAjuste` `_basicApagarSecciones` `_basicPintar` |
| `_basicCandado` | 38221 | 16 | `_proPitch` | `_basicPintar` |
| `_basicEncenderZona` | 37742 | 5 | — | `_basicApagarAjuste` |
| `_basicPestanaFuera` | 38352 | 5 | `_proPitch` | `showTab` |
| `_basicPintar` | 38245 | 61 | `_basicApagarZona` `_basicCandado` `_filterSettingsSidebar` | `applyRoleUI` |
| `_boneyardDe` | 13527 | 5 | `_normKey` | `_boneyardSync` |
| `_boneyardMarca` | 13494 | 15 | `_escAttr` `_he` | `renderStock` |
| `_boneyardSync` | 13535 | 19 | `_boneyardDe` `_he` `_origProjMostrar` | `setModalType` |
| `_borrarEnTanda` | 12443 | 15 | `_progFinBorrado` `_progPararOfrecer` `_progStart` `_tandaPaso` | `deleteSelectedMovements` |
| `_btnBusy` | 36575 | 46 | `_btnHideSiblings` `_he` | `_acWrite` `_aiSaveKey` `_avisarUbicacion` `_backupNow` `_busyRetry` `_catBarra` `_cfgAddInline` `_cfgCardAction` `_cfgPickBarra` `_commitImport` `_devolverLosQueSiguen` `_doDeleteIncomingItem` `_dqApply` `_eiSave` `_emailSaveAll` `_emptyTrash` `_fillMovIds` `_guardarPrecio` `_guardarUsuario_` `_loadOlderHistoryClicked` `_locBarra` `_locMarkDirty` `_matBarra` `_packsPanelAdd` `_packsPanelDelete` `_rebuildStockNow` `_restoreMovement` `_runDataCheck` `_saveCompanyProfile` `_saveDailyReport` `_saveWarehouseRoleLabel` `_sendDailyReportNow` `_spotMovementRows` `_submitAttachmentYa` `_undoImport` `_vacSubmit` `_wireSimilarGroups` `deleteUserPermanently` `runEmailImport` `saveEditMov` `saveIncomingItem` `submitLockMaterial` `submitMultiEntry` `submitMultiExit` `submitReassign` `submitReportIssue` `wizFinish` |
| `_btnDone` | 36764 | 7 | `_btnReset` | `_aiSaveKey` `_backupNow` `_dqApply` `_guardarPrecio` `_guardarUsuario_` `_incomingDeleted` `_packsPanelDelete` `_saveDailyReport` `_saveWarehouseRoleLabel` `_sendDailyReportNow` `_submitAttachmentYa` `_vacSubmit` `deleteUserPermanently` `saveIncomingItem` `submitReassign` |
| `_btnHideSiblings` | 36327 | 14 | — | `_btnBusy` |
| `_btnLabel` | 36757 | 6 | `_btnReset` | `_avisarUbicacion` `_cfgAddInline` `_cfgCardAction` `_commitImport` `_eiSave` `_emailSaveAll` `_locMarkDirty` `_mergeFailed` `_rebuildStockNow` `_rotuloHistorico` `_saveCompanyProfile` `runEmailImport` `saveEditMov` `submitLockMaterial` `submitMultiEntry` `submitMultiExit` `submitReportIssue` `wizFinish` |
| `_btnReset` | 36716 | 17 | `_btnShowSiblings` | `_acWrite` `_backupNow` `_btnDone` `_btnLabel` `_busyRetry` `_doDeleteIncomingItem` `_emptyTrash` `_emptyTrashSeguir` `_fillMovIds` `_guardarUsuario_` `_packsPanelAdd` `_restoreMovement` `_runDataCheck` `_submitAttachmentYa` `_undoImport` `_vigilarVentanasQueSeAbren` `closeModal` `saveIncomingItem` `submitReassign` |
| `_btnShowSiblings` | 36342 | 11 | — | `_btnReset` |
| `_buildRackMap` | 27792 | 16 | `nt` | `_refreshOpenRackDrawer` `openMoveContents` `openRackDrawer` `renderWarehouseMap` |
| `_buildStockDetailPanel` | 30636 | 33 | `_he` | `renderStats` |
| `_buscarGemelo` | 14530 | 22 | `_normKey` `_plegarConfundibles` | `_primerGemelo` |
| `_buscarTambienEnElArchivo` | 12026 | 3 | `_loadOlderHistoryClicked` | `renderMovements` |
| `_busyDelay` | 15010 | 4 | — | `_acWrite` `_busyRetry` `_doDeleteMovementRow` `_tandaPaso` |
| `_busyRetry` | 15282 | 21 | `_btnBusy` `_btnReset` `_busyDelay` `_isBusyError` `_setModalBusy` `showToast` | `_doDeleteIncomingItem` `saveIncomingItem` `submitMultiEntry` `submitMultiExit` |
| `_busyText` | 14328 | 5 | — | — |
| `_camaraOtraVez` | 25706 | 6 | — | `addDocGroup` |
| `_camposMas` | 13918 | 1 | — | `_plegarCamposSinUso` |
| `_camposSinUso` | 13922 | 15 | — | `_plegarCamposSinUso` |
| `_candPulsado` | 30300 | 7 | `_doUnlockMaterial` `_findLock` `openLockModal` | — |
| `_canSeeCosts` | 7099 | 3 | — | `_matLineTpl` `_renderPricesTab` `renderProjectView` `renderStats` |
| `_cargarCharts` | 35722 | 28 | — | `drawInventoryCharts` |
| `_catBarra` | 22044 | 67 | `_applyMergeLocally` `_barraMarcados` `_btnBusy` `_catMarcadas` `_cfgCall` `_h` `_mergeFailed` `_showConfirm` `loadDataFromGoogle` `mergeConfigValues` `processMovement` | `_renderCategoriesTab` |
| `_categoriaDesconocida` | 14714 | 20 | `_showConfirm` | `_errorConocido` |
| `_catHelperHtml` | 7474 | 4 | `openCategorySettings` | `_matLineTpl` `addExitMatLine` |
| `_catLabelFor` | 10725 | 13 | `nt` | `renderStock` |
| `_catMarcadas` | 22038 | 5 | — | `_catBarra` |
| `_catOptions` | 7399 | 5 | `_he` | `_catOptionsElegir` `openReassignModal` `refreshCategoryDropdowns` |
| `_catOptionsElegir` | 7426 | 5 | `_catOptions` | `addExitMatLine` `refreshCategoryDropdowns` |
| `_celdaDeTarjeta` | 8308 | 8 | `_colLabel` `_escAttr` | `renderMovements` `renderStock` |
| `_cerrarEditorDeColumnas` | 8488 | 8 | `_colCfg` `_setColBarMode` | `_wireTarjetas` |
| `_cerrarYSeguir` | 25460 | 5 | `_marcarGuardando` `closeModal` | `submitMultiEntry` |
| `_cfgAdd` | 23555 | 11 | `_cfgCall` | `_pintarAjustes` `_renderCategoriesTab` |
| `_cfgAddAll` | 26754 | 28 | `_cfgAddValue` `_progFinListas` `_progStart` `_progStep` `_recomputeCfgDeck` `_showConfirm` | `_paintDeck` |
| `_cfgAddInline` | 27220 | 16 | `_btnBusy` `_btnLabel` `_cfgAddValue` `_unqueueCfgAdd` `showToast` | `_maybeOfferCfgAdd` |
| `_cfgAddValue` | 27194 | 25 | `_comoSeGuarda` `_h` `processMovement` `refreshDropdowns` `updateConfig` | `_avisarUbicacion` `_cfgAddAll` `_cfgAddInline` `_cfgCardAction` `_crearUbicacionYSeguir` |
| `_cfgCall` | 23597 | 36 | `_applyCfgChangeLocally` `_cfgSetBusy` `_h` `_humanErr` `_isBusyError` `_itemsBy` `_rowLeaveAll` `_settingMsg` `processMovement` `updateConfig` | `_catBarra` `_cfgAdd` `_cfgPickBarra` |
| `_cfgCardAction` | 26816 | 60 | `_btnBusy` `_btnLabel` `_cfgAddValue` `_cfgHayVuelo` `_cfgKey` `_deckCardLeave` `_dismissCfgAdd` `_progFinListas` `_progStart` `_progStep` `_recomputeCfgDeck` `showToast` | `_paintDeck` `_syncCfgBell` |
| `_cfgHayVuelo` | 26813 | 1 | — | `_cfgCardAction` |
| `_cfgHintFor` | 26316 | 4 | `_anclaDeCampo` | `_clearCfgHint` |
| `_cfgKey` | 26405 | 1 | — | `_cfgCardAction` `_clearTypedCfgValue` `_dismissCfgAdd` `_noteTypedCfgValue` `_recomputeCfgDeck` `_renderCfgDeck` `_syncCfgBell` `_unqueueCfgAdd` |
| `_cfgKnownValues` | 26237 | 11 | — | `_maybeOfferCfgAdd` `_recomputeCfgDeck` `_renderCfgDeck` |
| `_cfgMarcados` | 21710 | 5 | — | `_cfgPickBarra` |
| `_cfgNorm` | 22900 | 3 | — | `_cfgSimilar` `_simGroupKey` |
| `_cfgPickBarra` | 21723 | 71 | `_applyMergeLocally` `_barraMarcados` `_btnBusy` `_cfgCall` `_cfgMarcados` `_h` `_itemsBy` `_mergeFailed` `_rowLeaveAll` `_showConfirm` `loadDataFromGoogle` `mergeConfigValues` `processMovement` | `_cfgPickWire` |
| `_cfgPickWire` | 21716 | 6 | `_cfgPickBarra` | `_pintarAjustes` |
| `_cfgScheduleDim` | 26996 | 6 | — | `_deckApply` `_renderCfgDeck` `_renderSysDeck` `_renderTodoDeck` |
| `_cfgSetBusy` | 23586 | 11 | — | `_cfgCall` |
| `_cfgSimilar` | 22908 | 29 | `_cfgNorm` | `_renderSimilarGroups` |
| `_cfgWake` | 27003 | 5 | — | `_deckApply` `_renderCfgDeck` `_renderSysDeck` `_renderTodoDeck` |
| `_checkExitMatSuggest` | 17663 | 28 | `_he` `_positionSuggestBox` `nt` | `addExitMatLine` |
| `_checkIncomingSuggest` | 16408 | 56 | `_clickIncomingSuggest` `_clickStockMatchSuggest` `_escAttr` `_incQtyText` `_incStillPending` `_isoDate` `_positionSuggestBox` `_stockMatchesFor` `nt` | `_matLineTpl` |
| `_checkPriceChange` | 16382 | 25 | `_normKey` | `_applyIncomingSuggest` `_clickStockMatchSuggest` `_matLineTpl` |
| `_checkStockSuggest` | 17239 | 33 | `_ayudaDeNombres` `_fueraSugerir` `_he` `_positionSuggestBox` `nt` | — |
| `_checkVersionMatch` | 35926 | 25 | `_barraArriba` | `loadDataFromGoogle` |
| `_cierreDeTanda` | 15158 | 11 | `_h` `_reloadWhenIdle` `processMovement` | `_delPump` `_wqPump` |
| `_cifraPorUnidad` | 10253 | 22 | — | `renderStats` |
| `_classifyLocation` | 27822 | 10 | — | `renderWarehouseMap` |
| `_clearCfgHint` | 26321 | 4 | `_cfgHintFor` | `_maybeOfferCfgAdd` |
| `_clearEditGapMarks` | 39453 | 8 | — | `_fillEditGapsFromHistory` |
| `_clearErrorLog` | 23338 | 37 | `_drawErrorLog` `_h` `_showConfirm` `clearErrorLog` `processMovement` `showToast` | `_drawErrorLog` |
| `_clearMovSelection` | 12192 | 8 | `_syncMovSelectAll` `_updateMovActionBar` | `saveEditMov` `showTab` |
| `_clearRowModes` | 21601 | 9 | `_applyRowMode` | `closeModal` `openSettingsModal` `showTab` `switchSettingsTab` |
| `_clearTypedCfgValue` | 26380 | 8 | `_cfgKey` `_recomputeCfgDeck` | `_maybeOfferCfgAdd` |
| `_clickIncomingSuggest` | 16486 | 5 | `_applyIncomingSuggest` | `_checkIncomingSuggest` |
| `_clickStockMatchSuggest` | 16473 | 11 | `_checkPriceChange` `_fillSharedFromHistory` | `_checkIncomingSuggest` |
| `_coClearLogo` | 18858 | 1 | `_renderCompanyTab` | `_renderCompanyTab` |
| `_coCurrentLogoUrl` | 18634 | 5 | — | `_coLogoBoxHtml` `_renderCompanyTab` |
| `_colBarEl` | 8456 | 1 | — | `_setColBarMode` |
| `_colCfg` | 8090 | 1 | — | `_cerrarEditorDeColumnas` `_colDef` `_colHeadRowHtml` `_colHidden` `_colOrder` `_defaultColOrder` `_fijarMinTabla` `_migratedHidden` `_saveColView` `_wireColEdit` `finishColEdit` `renderColHead` `resetColEdit` `toggleColEdit` |
| `_colDef` | 8280 | 5 | `_colCfg` | `_colHeadRowHtml` `_colLabel` `_colOrder` `finishColEdit` |
| `_colHeadRowHtml` | 8327 | 67 | `_colCfg` `_colDef` `_colHidden` `_colLabel` `_colOrder` `_colSuppressed` `_escAttr` `_he` | `renderColHead` `renderMovements` |
| `_colHidden` | 8192 | 8 | `_colCfg` `_mergedHidden` `_migratedHidden` | `_colHeadRowHtml` `_visibleColCount` `_wireColEdit` `renderMovements` `renderStock` |
| `_colLabel` | 8317 | 5 | `_colDef` `_labelKey` | `_celdaDeTarjeta` `_colHeadRowHtml` |
| `_collectDocGroups` | 26024 | 21 | — | `submitAttachment` `submitMultiEntry` |
| `_coLogoBoxHtml` | 18640 | 10 | `_coCurrentLogoUrl` `_escAttr` | `_renderCompanyTab` |
| `_coLogoPick` | 18848 | 9 | `_renderCompanyTab` `_resizeLogoFile` | `_renderCompanyTab` |
| `_colOrder` | 8115 | 48 | `_colCfg` `_colDef` `_defaultColOrder` | `_colHeadRowHtml` `_visibleColCount` `_wireColEdit` `renderMovements` `renderStock` |
| `_colSuppressed` | 8186 | 5 | — | `_colHeadRowHtml` `_visibleColCount` `renderStock` |
| `_commitImport` | 21338 | 64 | `_btnBusy` `_btnLabel` `_drawImportHistory` `_h` `_impEstado` `_numMiles` `_progEnd` `_progStart` `commitImport` `loadDataFromGoogle` `processMovement` `showToast` | `_impPintarTabla` |
| `_comoSeGuarda` | 27190 | 3 | — | `_avisarUbicacion` `_cfgAddValue` `_crearUbicacionYSeguir` |
| `_compressImage` | 25952 | 70 | — | `_handlePhotoFiles` `_handleRackPhotoFileChange` |
| `_confirmCancel` | 39349 | 5 | — | — |
| `_confirmOk` | 39344 | 5 | — | — |
| `_connDatosAlDia` | 38543 | 8 | `_barraArriba` | `loadDataFromGoogle` |
| `_costLabelFor` | 15855 | 4 | — | `_matLineTpl` `_syncCostLabel` |
| `_coUndoLogo` | 18859 | 1 | `_renderCompanyTab` | `_renderCompanyTab` |
| `_countMoveMaterialLines` | 10705 | 16 | — | `_moveTypeBarClick` |
| `_crearUbicacionYSeguir` | 14467 | 19 | `_cfgAddValue` `_comoSeGuarda` `showToast` | `_ubicacionDesconocida` |
| `_csvCell` | 27744 | 5 | — | `exportMovementsCSV` `exportProjectCSV` |
| `_dataUrlToBlob` | 30024 | 9 | — | `openMediaPreview` |
| `_dayLabel` | 32506 | 5 | — | `renderIncomingWeekGrid` |
| `_debounce` | 37300 | 4 | — | — |
| `_deckAnclarFondo` | 27076 | 14 | `_deckSoltarFondo` `_deckTopado` | `_deckApply` |
| `_deckApply` | 27091 | 18 | `_cfgScheduleDim` `_cfgWake` `_deckAnclarFondo` `_deckSoltarFondo` | `_deckEnter` `_deckLeave` `_deckTogglePin` |
| `_deckCardLeave` | 26541 | 6 | `_deckSalidaMs` | `_cfgCardAction` `_dismissSysCard` `_unqueueCfgAdd` |
| `_deckEnter` | 27110 | 5 | `_deckApply` | — |
| `_deckLeave` | 27116 | 4 | `_deckApply` | — |
| `_deckSalidaMs` | 26516 | 9 | — | `_deckCardLeave` |
| `_deckSoltarFondo` | 27071 | 4 | — | `_deckAnclarFondo` `_deckApply` |
| `_deckTogglePin` | 27121 | 4 | `_deckApply` | — |
| `_deckTopado` | 27066 | 4 | — | `_deckAnclarFondo` |
| `_defaultColOrder` | 8092 | 1 | `_colCfg` | `_colOrder` `resetColEdit` |
| `_delEnqueue` | 12675 | 1 | `_delPump` | `_doDeleteMovementRow` |
| `_delPump` | 12677 | 9 | `_cierreDeTanda` | `_delEnqueue` |
| `_devolverLosQueSiguen` | 36566 | 8 | `_btnBusy` | `_renderSettingsTab` `renderAll` |
| `_dismissCfgAdd` | 26413 | 5 | `_cfgKey` `_loadDismissed` | `_cfgCardAction` |
| `_dismissNudge` | 9412 | 7 | `_nudgeQuietFor` | `_showSetupNudge` |
| `_dismissSimGroup` | 22950 | 5 | `_loadSimDismissed` `_simGroupKey` | `_wireSimilarGroups` |
| `_dismissSysCard` | 36029 | 22 | `_deckCardLeave` `_h` `_renderSysDeck` `dismissSystemCard` `processMovement` | `_paintDeck` `_syncCfgBell` |
| `_displayRole` | 7095 | 1 | — | `_roleBadge` `_setAccountIdentity` `renderActiveUsers` |
| `_distanciaTexto` | 34919 | 16 | — | `_dominioParecido` |
| `_docsAbrir` | 26058 | 7 | — | `_docsPlegar` |
| `_docsConContenido` | 26069 | 10 | — | `_docsPlegar` |
| `_docsPlegar` | 26080 | 8 | `_docsAbrir` `_docsConContenido` | `resetDocBuilder` |
| `_doDeleteIncomingItem` | 32151 | 34 | `_btnBusy` `_btnReset` `_busyRetry` `_h` `_incomingDeleted` `_stripTags` `deleteIncoming` `processMovement` `showToast` | `deleteIncomingItem` |
| `_doDeleteMovementRow` | 12691 | 144 | `_aplicarStockDelServidor` `_busyDelay` `_delEnqueue` `_h` `_hayMasEscrituras` `_isBusyError` `_isGoneError` `_marcarAplazable` `_movPorClave` `_movRowEl` `_progStep` `_reloadWhenIdle` `_rowLeave` `_stripTags` `_sysCacheDrop` `manageMaterial` `processMovement` `renderAll` `showToast` | `deleteMovementRow` `deleteSelectedMovements` |
| `_dominioParecido` | 34936 | 19 | `_distanciaTexto` | `saveUser` |
| `_doUnlockMany` | 28247 | 44 | `_aplicarCandados` `_h` `_repintarCajonSiProcede` `_stripTags` `processMovement` `renderStock` `renderWarehouseMap` `showToast` `unlockMaterials` | `releaseEmptyReservationsConfirm` |
| `_doUnlockMaterial` | 30507 | 75 | `_acWrite` `_aplicarCandados` `_h` `_humanErr` `_lockById` `_rebuildLocksIndex` `_rehacerReserva` `_repintarTrasReserva` `_stripTags` `showToast` `unlockMaterial` | `_candPulsado` `unlockMaterialConfirm` |
| `_downloadImportTemplate` | 20866 | 9 | — | `_renderImportTab` |
| `_dqApply` | 20282 | 48 | `_acWrite` `_btnBusy` `_btnDone` `_h` `_reloadWhenIdle` `applyDataQualityFix` | `_dqCard` |
| `_dqCard` | 20127 | 126 | `_dqApply` `_escAttr` `_he` | `_drawDataCheck` |
| `_drawAiBox` | 20346 | 15 | `_aiRemoveKey` `_aiShowForm` `_he` | `_loadAiStatus` |
| `_drawBackupBox` | 20624 | 113 | `_backupNow` `_fmtWhen` `_he` `_toggleBackup` | `_loadBackupStatus` `_toggleBackup` |
| `_drawDailyReport` | 19984 | 55 | `_he` `_hourLabel` `_saveDailyReport` `_sendDailyReportNow` `_vigilarGuardar` | `_loadDailyReport` `_saveDailyReport` |
| `_drawDataCheck` | 20254 | 27 | `_dqCard` `_runDataCheck` | `_renderSystemTab` `_runDataCheck` |
| `_drawErrorLog` | 23276 | 58 | `_clearErrorLog` `_errLogFilaHtml` `_errLogPintarContador` `_he` `_refrescarErrorLog` | `_clearErrorLog` `_errorLogMeterArriba` `_loadSettings` `_refrescarErrorLog` `_renderErrorLogTab` |
| `_drawImportHistory` | 21423 | 27 | `_escAttr` `_fmtWhen` `_he` `_loadImportHistory` `_undoImport` | `_commitImport` `_loadImportHistory` `_renderImportTab` `_undoImport` |
| `_drawPmDirectory` | 23413 | 26 | `_he` `_pmDirAdd` `_pmDirBarra` | `_loadSettings` `_renderPmDirectoryTab` |
| `_drawSpaceBox` | 20469 | 57 | `_fmtInt` `_fmtYears` `_he` | `_loadSpaceUsage` |
| `_eiPayload` | 32345 | 19 | — | `_eiSave` |
| `_eiSave` | 32370 | 24 | `_btnBusy` `_btnLabel` `_eiPayload` `_h` `addIncoming` `processMovement` `showToast` | `_emailSaveAll` `_renderEmailDrafts` |
| `_eiSkip` | 32365 | 4 | — | `_renderEmailDrafts` |
| `_eiSyncMode` | 32334 | 10 | — | `_renderEmailDrafts` |
| `_emailImportAMano` | 32212 | 4 | `closeModal` `openIncomingModal` | `runEmailImport` |
| `_emailImportBack` | 32217 | 5 | — | — |
| `_emailSaveAll` | 32397 | 16 | `_btnBusy` `_btnLabel` `_eiSave` `closeModal` `loadDataFromGoogle` `showToast` | — |
| `_emptyTrash` | 19692 | 54 | `_acWrite` `_btnBusy` `_btnReset` `_emptyTrashSeguir` `_h` `_humanErr` `_loadTrash` `_progEnd` `_progStart` `_rowLeaveAll` `_showConfirm` `_sysCacheDrop` `manageMaterial` `showToast` | `_paintTrash` |
| `_emptyTrashSeguir` | 19667 | 24 | `_acWrite` `_btnReset` `_h` `_humanErr` `_loadTrash` `_progEnd` `_sysCacheDrop` `manageMaterial` `showToast` | `_emptyTrash` |
| `_enModoTarjeta` | 11377 | 3 | — | `_sincronizarTarjetas` `_sugColocar` `_wireTarjetas` |
| `_enterGatedScreen` | 35198 | 10 | — | `_showAccessDeniedScreen` `_showGoogleSignIn` |
| `_entradasDeLaEntrega` | 31204 | 8 | — | `_incRowHtml` `_ofrecerCorregirLaEntrada` `_verLaEntradaDeLaEntrega` |
| `_entryFromIncoming` | 31430 | 66 | `_updateMoveSubmitState` `nt` `openMoveModal` `showToast` `syncMatLineQty` `updateMatLineNameList` `updateMultiMatTotal` | `_todoDo` `saveIncomingItem` |
| `_entryTodoResolve` | 36182 | 7 | `_todoDrop` | `submitMultiEntry` `submitMultiExit` |
| `_entryUnitCost` | 16106 | 11 | `_packFactor` | `submitMultiEntry` |
| `_equisAncho` | 26287 | 10 | — | `_equisMedir` `_ponerEquis` |
| `_equisMedir` | 26304 | 6 | `_equisAncho` | `_vigilarVentanasQueSeAbren` `openMoveModal` `showTab` |
| `_equisTrasPintar` | 38314 | 3 | `_ponerEquis` | `_pintarAjustes` |
| `_eraDeLaMisma` | 8239 | 6 | — | `_mergedHidden` |
| `_errLogClave` | 23219 | 4 | — | `_errorLogFilasNuevas` |
| `_errLogFilaHtml` | 23265 | 10 | `_he` | `_drawErrorLog` `_errorLogMeterArriba` |
| `_errLogFiltroActual` | 23205 | 4 | — | `_errorLogMeterArriba` `_loadSettings` `_refrescarErrorLog` |
| `_errLogPintarContador` | 23252 | 6 | — | `_drawErrorLog` `_errorLogMeterArriba` |
| `_errorConocido` | 14820 | 9 | `_categoriaDesconocida` `_gemeloConfundible` `_mismoSitio` `_reservaImpide` `_shortStockFix` `_ubicacionDesconocida` | `_vacSubmit` `submitMultiEntry` `submitMultiExit` `submitReassign` |
| `_errorLogFilasNuevas` | 23214 | 5 | `_errLogClave` | `_refrescarErrorLog` |
| `_errorLogMeterArriba` | 23227 | 22 | `_drawErrorLog` `_errLogFilaHtml` `_errLogFiltroActual` `_errLogPintarContador` | `_refrescarErrorLog` |
| `_escAbrir` | 33653 | 60 | `_escLatido` `_escMensajeNo` `_escPintar` `_escReset` `_escSePuede` `_showConfirm` | — |
| `_escAcciones` | 33499 | 21 | — | `_escPintar` |
| `_esCampoDeUbicacion` | 27346 | 11 | `_esSitioDeFuera` `_sugListaDe` | `_ponerUbicacion` `_prepararRanurasDeUbicacion` `_primeraUbicacionMala` `_sugArrancar` |
| `_escAttr` | 24555 | 4 | — | `_barraMarcados` `_boneyardMarca` `_celdaDeTarjeta` `_checkIncomingSuggest` `_coLogoBoxHtml` `_colHeadRowHtml` `_dqCard` `_drawImportHistory` `_impPintarTabla` `_incItemHtml` `_infoIc` `_levelsCell` `_locBloqueHuerfanas` `_monItemHtml` `_monToggleItem` `_offerAlsoArrived` `_onIncFileChange` `_packAsk` `_packsPanelAdd` `_paintTrash` `_personShow` `_preciosFiltrar` `_rdwBoton` `_renderCategoriesTab` `_renderCompanyTab` `_renderEmailDrafts` `_renderLocGroup` `_renderMonitor` `_renderPermissionsTab` `_renderPricesTab` `_renderReportIssuePreview` `_renderUsersTable` `_reservasTiraHtml` `_syncTransferSrcRacks` `_trashDrop` `_userCellHtml` `_userInlineHtml` `_wizDibuja` `_wizDrawUsers` `addExitLocRowMat` `openMoveContents` `renderDocLinks` `renderMovements` `renderStock` `renderTransferLocPicker` `wizRender` |
| `_escCerrar` | 33837 | 12 | — | `_escHacer` |
| `_escDeLaImagen` | 33800 | 22 | `_escPintar` `_escPitar` `_escRecibir` | `_escFoto` |
| `_escFoto` | 33758 | 24 | `_escDeLaImagen` `_escPintar` | — |
| `_escHacer` | 33523 | 28 | `_escCerrar` `_prefillMoveModalMaterial` `openMoveModal` `openRackDrawer` | `_escPintar` |
| `_escLatido` | 33718 | 19 | `_escPintar` `_escPitar` `_escRecibir` | `_escAbrir` |
| `_escLeer` | 33440 | 20 | — | `_escRecibir` |
| `_escMensajeNo` | 33598 | 25 | — | `_escAbrir` |
| `_escPintar` | 33853 | 28 | `_escAcciones` `_escHacer` `_he` | `_escAbrir` `_escDeLaImagen` `_escFoto` `_escLatido` |
| `_escPintarBoton` | 33637 | 15 | `_escSePuede` | `applyRoleUI` |
| `_escPitar` | 33825 | 11 | — | `_escDeLaImagen` `_escLatido` |
| `_escRecibir` | 33471 | 19 | `_escLeer` | `_escDeLaImagen` `_escLatido` |
| `_escReset` | 33466 | 3 | — | `_escAbrir` |
| `_escSePuede` | 33559 | 38 | — | `_escAbrir` `_escPintarBoton` |
| `_esSitioDeFuera` | 27321 | 3 | — | `_esCampoDeUbicacion` |
| `_exitBloqueado` | 10569 | 16 | `_findLock` | `exitSelectedStock` |
| `_exitLiveNotice` | 16770 | 44 | `_he` `_normKey` `_qty` `_qtyText` `nt` | `_refreshOpenExitForm` |
| `_falloDeEntorno` | 25349 | 4 | — | `submitMultiEntry` |
| `_fetchPrivateFile` | 11195 | 13 | `_privLater` `_privPump` `extractDriveId` | `_privImgTag` `_privPump` `applyCompanyBranding` `openMediaPreview` |
| `_fijarMinTabla` | 8434 | 12 | `_anchoDeclarado` `_colCfg` | `renderColHead` `renderMovements` |
| `_filaFantasma` | 25414 | 12 | `_he` | `_marcarGuardando` |
| `_fillEditGapsFromHistory` | 39462 | 44 | `_clearEditGapMarks` `nt` | `openEditMovModal` |
| `_fillExitLinesFrom` | 10661 | 15 | `addExitMatLine` `autoFillExitMatRows` `nt` `updateMultiExitTotal` | `_moveTypeBarClick` `exitSelectedStock` |
| `_fillMovIds` | 19929 | 25 | `_acWrite` `_btnBusy` `_btnReset` `_h` `_loadMovIdStatus` `_showConfirm` `_sysCacheDrop` `showToast` | `_paintMovIdStatus` |
| `_fillQtyFromAvail` | 14178 | 6 | — | `checkStock` |
| `_fillSharedFromData` | 16541 | 24 | — | `_applyIncomingSuggest` `_fillSharedFromHistory` |
| `_fillSharedFromHistory` | 16567 | 14 | `_fillSharedFromData` `nt` | `_applyIncomingSuggest` `_applyStockSuggest` `_clickStockMatchSuggest` `addMatLine` |
| `_filterMatList` | 24283 | 31 | `_he` `_matBarra` `catBadge` | `_applyMatChangeLocally` `_loadMatList` `_loadSettings` `_renderMaterialsTab` |
| `_filterSettingsSidebar` | 18299 | 25 | `_settingsTabVisible` | `_basicPintar` `openSettingsModal` |
| `_filtrarAlEscribir` | 37325 | 13 | — | — |
| `_findLock` | 7231 | 1 | `_normKey` | `_candPulsado` `_exitBloqueado` `_rdwMoveFromDrawer` `_rdwReassignFromDrawer` `_stockLocks` `openMoveContents` `openRackDrawer` `openReassignModal` `syncExitRackAvail` `validateTransferRows` |
| `_findSimilarMaterial` | 26114 | 29 | `nt` | `triggerSimilarCheck` |
| `_firmaDeAjustes` | 18419 | 4 | — | `_pintarAjustes` `_refrescarAjustesAbiertos` |
| `_fitAppLogo` | 9431 | 16 | `_syncBrandWidth` | `applyCompanyBranding` |
| `_flashModalHeader` | 25304 | 5 | — | `_reabrirConLoEscrito` `closeIfOutside` |
| `_floatPlace` | 24636 | 18 | — | `_personFollow` `_personShow` `_tipPlace` |
| `_flotaEncima_` | 25139 | 6 | — | `_syncModalShield` |
| `_fmtInt` | 20458 | 1 | — | `_drawSpaceBox` |
| `_fmtMB` | 25802 | 1 | — | `_handlePhotoFiles` |
| `_fmtWhen` | 35971 | 9 | — | `_drawBackupBox` `_drawImportHistory` `_impCabecera` `_paintTrash` `_renderSysDeck` `_renderSystemTab` `_renderTodoDeck` `_syncCfgBell` |
| `_fmtYears` | 20462 | 6 | — | `_drawSpaceBox` |
| `_focusMoveName` | 29892 | 13 | `_moveNameEl` | `_moveTypeBarClick` `openMoveModal` |
| `_fueraAplicar` | 17578 | 61 | `_ayudaDeNombres` `_syncMoveMatTotal` `nt` | — |
| `_fueraCat` | 17332 | 1 | — | `_fueraOrigenAuto` `_fueraSugerir` |
| `_fueraDelMaterial` | 17503 | 7 | `nt` | `_fueraOrigenAuto` |
| `_fueraNum` | 17338 | 3 | — | `_fueraSugerir` |
| `_fueraOlvidar` | 17324 | 4 | — | `setModalType` |
| `_fueraOrigenAuto` | 17516 | 46 | `_ayudaDeNombres` `_fueraCat` `_fueraDelMaterial` `_fueraSugerir` `_syncMoveMatTotal` `nt` | — |
| `_fueraPedir` | 17342 | 26 | `getOutstandingBySite` | `_fueraSugerir` |
| `_fueraSobrante` | 17455 | 20 | `nt` | — |
| `_fueraSugerir` | 17369 | 71 | `_ayudaDeNombres` `_fueraCat` `_fueraNum` `_fueraPedir` `_he` `_positionSuggestBox` `nt` | `_checkStockSuggest` `_fueraOrigenAuto` |
| `_gemeloConfundible` | 14572 | 55 | `_showConfirm` | `_errorConocido` |
| `_guardarPrecio` | 23909 | 48 | `_btnBusy` `_btnDone` `_h` `_preciosFiltrar` `_preciosPintarCuerpo` `_stripTags` `processMovement` `setMaterialPrice` `showToast` | `_preciosFiltrar` |
| `_guardarUsuario_` | 35112 | 67 | `_btnBusy` `_btnDone` `_btnReset` `_h` `_isoDate` `_renderUsersTable` `_sysCachePut` `_userFormMsg` `addUser` `closeModal` `processMovement` `resetUserForm` `showToast` `updateUser` | `saveUser` |
| `_h` | 7117 | 1 | — | `_aiRemoveKey` `_aiSaveKey` `_alsoArrivedSave` `_backupNow` `_catBarra` `_cfgAddValue` `_cfgCall` `_cfgPickBarra` `_cierreDeTanda` `_clearErrorLog` `_commitImport` `_dismissSysCard` `_doDeleteIncomingItem` `_doDeleteMovementRow` `_doUnlockMany` `_doUnlockMaterial` `_dqApply` `_eiSave` `_emptyTrash` `_emptyTrashSeguir` `_fillMovIds` `_guardarPrecio` `_guardarUsuario_` `_handleRackPhotoFileChange` `_initMultiMatSection` `_loadAiStatus` `_loadBackupStatus` `_loadDailyReport` `_loadImportHistory` `_loadMatList` `_loadMovIdStatus` `_loadMoves` `_loadOlderHistoryClicked` `_loadSettings` `_loadSpaceUsage` `_loadTrash` `_loadUsersTable` `_locBarra` `_locMarkDirty` `_matCall` `_packSave` `_packsPanelAdd` `_packsPanelDelete` `_packsPanelEdit` `_parseImportSheet` `_pmDirAdd` `_pmDirDelete` `_propagarALaEntrada` `_quitarFotoDeEstante` `_rebuildStockNow` `_refrescarErrorLog` `_rehacerReserva` `_renderPmDirectoryTab` `_reportClientError` `_restoreMovement` `_runDataCheck` `_saveArchiveCutoff` `_saveCompanyProfile` `_saveDailyReport` `_savePermSwitch` `_saveWarehouseRoleLabel` `_sendDailyReportNow` `_spotMovementRows` `_submitAttachmentYa` `_tandaPaso` `_toggleBackup` `_undoImport` `_vacDeshacerAhora` `_vacSubmit` `_wireSimilarGroups` `deleteUserPermanently` `finishColEdit` `resetColEdit` `runEmailImport` `saveEditMov` `saveIncomingItem` `saveMonitorSettings` `submitLockMaterial` `submitMultiEntry` `submitMultiExit` `submitReassign` `submitReportIssue` `toggleSelectedUsers` |
| `_handleNeedsSetup` | 8818 | 18 | `_he` `wizStart` | `loadDataFromGoogle` |
| `_handlePhotoFiles` | 25840 | 34 | `_addRejectedFileChip` `_compressImage` `_fmtMB` `_he` `_updateDocPhotoCount` `showToast` | `addDocGroup` |
| `_handleRackPhotoFileChange` | 30188 | 47 | `_compressImage` `_h` `_progEnd` `_progStart` `_stripTags` `processMovement` `renderStock` `renderWarehouseMap` `uploadRackPhoto` | — |
| `_hasRejectedFiles` | 25826 | 4 | — | `_syncSaveDisabledForBadFiles` |
| `_hayEntregasAtadas` | 31218 | 7 | — | `_incRowHtml` |
| `_hayMasEscrituras` | 15148 | 3 | — | `_doDeleteMovementRow` `_marcarAplazable` `_refrescarAjustesAbiertos` |
| `_he` | 24550 | 4 | — | `_avisarUbicacion` `_barraMarcados` `_boneyardMarca` `_boneyardSync` `_btnBusy` `_buildStockDetailPanel` `_catOptions` `_checkExitMatSuggest` `_checkStockSuggest` `_colHeadRowHtml` `_dqCard` `_drawAiBox` `_drawBackupBox` `_drawDailyReport` `_drawErrorLog` `_drawImportHistory` `_drawPmDirectory` `_drawSpaceBox` `_errLogFilaHtml` `_escPintar` `_exitLiveNotice` `_filaFantasma` `_filterMatList` `_fueraSugerir` `_handleNeedsSetup` `_handlePhotoFiles` `_impCabecera` `_impPintarTabla` `_importSheetPickerHtml` `_incDupPreguntar` `_incItemHtml` `_incRowHtml` `_labelHtml` `_llenarFiltroDeEstado` `_loadMatList` `_loadUsersTable` `_locBloqueHuerfanas` `_locLabelHtml` `_monItemHtml` `_monToggleItem` `_offerAlsoArrived` `_onIncFileChange` `_openLabels` `_packAsk` `_packsPanelAdd` `_paintMoves` `_paintTrash` `_parseImportSheet` `_personShow` `_pintarAjustes` `_preciosFiltrar` `_preciosPintarCuerpo` `_privImgTag` `_proPitch` `_proToast` `_refrescarErrorLog` `_refreshPmDatalist` `_renderAttachExistingDocs` `_renderCategoriesTab` `_renderCfgDeck` `_renderEmailDrafts` `_renderLocGroup` `_renderMonitor` `_renderPacksPanel` `_renderPermissionsTab` `_renderPmDirectoryTab` `_renderPricesTab` `_renderSimilarGroups` `_renderSysDeck` `_renderSystemTab` `_renderTodoDeck` `_renderUsersTable` `_reservasTiraHtml` `_roleBadge` `_rowModeBarHtml` `_setAccountIdentity` `_showAccessDeniedScreen` `_showGoogleSignIn` `_showPrompt` `_showSetupNudge` `_sugAbrir` `_syncCfgBell` `_syncCostLabel` `_syncPackNote` `_syncTransferSrcRacks` `_sysActRefHtml` `_sysCajaInicial` `_sysLoad` `_userCellHtml` `_userInlineHtml` `addDocGroup` `catBadge` `checkStock` `loadDataFromGoogle` `openIncomingModal` `openMediaPreview` `openMoveContents` `openRackDrawer` `openReassignModal` `renderActiveUsers` `renderDocLinks` `renderIncomingTable` `renderMovements` `renderProjectView` `renderStock` `renderTransferLocPicker` `renderWarehouseMap` `runEmailImport` `showToast` `stockBadge` `wizFinish` `wizRender` |
| `_hideSplash` | 37276 | 12 | — | `loadDataFromGoogle` `setConnStatus` |
| `_hourLabel` | 19972 | 5 | — | `_drawDailyReport` |
| `_humanErr` | 15034 | 14 | `_stripTags` | `_acWrite` `_cfgCall` `_doUnlockMaterial` `_emptyTrash` `_emptyTrashSeguir` `_matCall` `_mergeFailed` `_rehacerReserva` `_restoreMovement` `_runDataCheck` `_vacDeshacerAhora` `_vacSubmit` `runEmailImport` `saveEditMov` |
| `_idDeDespliegue` | 35293 | 4 | — | `_startGoogleLogin` |
| `_impCabecera` | 21079 | 50 | `_fmtWhen` `_he` `_importSheetPickerHtml` | `_renderImportPreview` |
| `_impErroresDeFila` | 21015 | 11 | — | `_impFilaCon` |
| `_impEstado` | 21156 | 16 | `_impFilaCon` | `_commitImport` `_impPintarTabla` |
| `_impFilaCon` | 21029 | 18 | `_impErroresDeFila` `_qty` | `_impEstado` `_impPintarTabla` |
| `_importSheetPickerHtml` | 20957 | 12 | `_he` | `_impCabecera` `_parseImportSheet` |
| `_impPintarTabla` | 21173 | 143 | `_commitImport` `_escAttr` `_he` `_impEstado` `_impFilaCon` `_numMiles` | `_renderImportPreview` |
| `_incAplicarLocal` | 31542 | 48 | `_limpiarNombre` | `saveIncomingItem` |
| `_incCamposBuscables` | 31098 | 3 | — | `renderIncomingTable` |
| `_incDateLabel` | 31369 | 7 | — | `_incDupFilas` `_incItemHtml` `_incRowHtml` `_offerAlsoArrived` |
| `_incDiasEntre` | 31626 | 6 | — | `_incFechasCerca` |
| `_incDupCrearIgual` | 31769 | 7 | `closeModal` | — |
| `_incDupEditarLaQueExiste` | 31756 | 10 | `closeModal` `openIncomingModal` `showToast` | — |
| `_incDupFilas` | 31679 | 16 | `_incDateLabel` `_qtyText` | `_incDupPreguntar` |
| `_incDuplicados` | 31646 | 26 | `_incFechasCerca` `nt` | `saveIncomingItem` |
| `_incDupPreguntar` | 31696 | 57 | `_he` `_incDupFilas` `nt` | `saveIncomingItem` |
| `_incEntryWhere` | 32718 | 18 | `_incMatchesMove` | `showMorningPopup` |
| `_incFechasCerca` | 31639 | 4 | `_incDiasEntre` | `_incDuplicados` |
| `_incFirstDocUrl` | 32119 | 1 | — | `_incItemHtml` `_incRowHtml` `openIncomingModal` |
| `_incInWeek` | 32597 | 7 | `_weekBounds` | `_weekArrivals` |
| `_incIsOverdue` | 31390 | 4 | — | `_incRowHtml` `renderIncomingTable` |
| `_incItemHtml` | 32011 | 55 | `_escAttr` `_he` `_incDateLabel` `_incFirstDocUrl` `_incQtyText` `catBadge` | `renderIncomingWeekGrid` `showMorningPopup` |
| `_incMatchesMove` | 32703 | 14 | `_incOnDay` `nt` | `_alsoArrivedCandidates` `_incEntryWhere` |
| `_incomingDeleted` | 32185 | 8 | `_btnDone` `closeModal` `loadDataFromGoogle` `showToast` | `_doDeleteIncomingItem` |
| `_incOnDay` | 31383 | 6 | — | `_incMatchesMove` `_weekArrivals` `checkMorningPopup` `renderIncomingWeekGrid` `showMorningPopup` |
| `_incQtyText` | 32113 | 4 | — | `_checkIncomingSuggest` `_incItemHtml` |
| `_incRowHtml` | 31228 | 41 | `_entradasDeLaEntrega` `_hayEntregasAtadas` `_he` `_incDateLabel` `_incFirstDocUrl` `_incIsOverdue` `_isoDate` `_privImgTag` `catBadge` | `renderIncomingTable` |
| `_incSetCategory` | 32087 | 18 | — | `openIncomingModal` |
| `_incStillPending` | 32556 | 16 | — | `_alsoArrivedCandidates` `_checkIncomingSuggest` `_overdueThisWeek` `_thisWeeksDeliveries` `checkMorningPopup` |
| `_incSyncDateMode` | 31353 | 13 | — | `openIncomingModal` |
| `_infoIc` | 24563 | 3 | `_escAttr` | `_renderCompanyTab` `_renderPermissionsTab` `_renderSystemTab` `_statLabel` `_syncPackCostMath` |
| `_initialsFor` | 39158 | 8 | — | `_setAccountIdentity` |
| `_initModalShield` | 25258 | 8 | `_onShieldKeydown` `_shieldObserve` `_syncModalShield` | — |
| `_initMultiExitSection` | 16600 | 9 | `addExitMatLine` `toggleExitSameDestination` | `setModalType` |
| `_initMultiMatSection` | 16341 | 17 | `_h` `_pmDirPoner` `_refreshPmDatalist` `addMatLine` `getPmDirectory` `processMovement` `toggleEntrySameInfo` | `setModalType` |
| `_initMultiTransferSection` | 13330 | 10 | `addTransferRow` | `openMoveModal` `setModalType` |
| `_isBusyError` | 14309 | 4 | — | `_acWrite` `_busyRetry` `_cfgCall` `_doDeleteMovementRow` `_mergeFailed` `_tandaPaso` |
| `_isForeignError` | 7134 | 5 | — | `_reportClientError` |
| `_isGoneError` | 14322 | 4 | — | `_doDeleteMovementRow` |
| `_isoDate` | 32437 | 7 | — | `_checkIncomingSuggest` `_guardarUsuario_` `_incRowHtml` `_refreshMorningPopup` `_thisWeeksDeliveries` `_todayIso` `_weekBounds` `checkMorningPopup` `closeMorningPopup` `openIncomingModal` `openWeekSchedule` `renderIncomingTable` `renderIncomingWeekGrid` `submitReassign` |
| `_isPackUnit` | 15866 | 1 | — | `_packFactor` `_syncPackNote` |
| `_itemsBy` | 36422 | 11 | — | `_cfgCall` `_cfgPickBarra` `_locBarra` `_pmDirDelete` |
| `_labelHtml` | 33283 | 41 | `_he` `_labelQr` `_labelValClass` `_qtyText` | `_labelsPrint` `_labelsRedraw` |
| `_labelKey` | 8289 | 1 | — | `_colLabel` `finishColEdit` |
| `_labelQr` | 33264 | 8 | `_labelQrTexto` `qrSvg` | `_labelHtml` |
| `_labelQrTexto` | 33251 | 8 | — | `_labelQr` |
| `_labelsAll` | 34134 | 6 | `_labelsRedraw` | — |
| `_labelsChosen` | 34010 | 43 | — | `_labelsPrint` `_labelsRedraw` |
| `_labelsClose` | 34173 | 6 | `_labelsDone` | `_labelsPrint` |
| `_labelsDone` | 34182 | 6 | — | `_labelsClose` `_openLabels` |
| `_labelsFromEntry` | 32775 | 49 | — | `submitMultiEntry` |
| `_labelsFromMovements` | 12295 | 22 | — | `printSelectedLabels` `submitMultiEntry` `submitReassign` |
| `_labelsPintarPapel` | 34146 | 10 | — | `_openLabels` |
| `_labelsPrint` | 34157 | 15 | `_labelHtml` `_labelsChosen` `_labelsClose` `showToast` | — |
| `_labelsRedraw` | 34054 | 79 | `_labelHtml` `_labelsChosen` | `_labelsAll` `_openLabels` |
| `_labelValClass` | 33273 | 7 | — | `_labelHtml` |
| `_leerBase64Crudo` | 8723 | 8 | — | `getBase64` |
| `_letterSort` | 27812 | 7 | — | `renderWarehouseMap` |
| `_levelsCell` | 10807 | 28 | `_escAttr` `_levelsOf` `_lvReasons` | `renderStock` |
| `_levelsOf` | 10776 | 7 | — | `_levelsCell` |
| `_limpiarAvisoAjustes` | 21572 | 4 | — | `switchSettingsTab` |
| `_limpiarFicheroImport` | 20885 | 11 | — | `_onImportFileChange` `_renderImportTab` |
| `_limpiarGuardando` | 25450 | 6 | `dismissToast` | `_marcarGuardando` `_vacDeshacerAhora` `_vacSubmit` `submitMultiEntry` |
| `_limpiarNombre` | 7334 | 4 | — | `_incAplicarLocal` `saveIncomingItem` |
| `_lineaVersion` | 39256 | 5 | — | `_pintarVersionAjustes` `_setAccountIdentity` |
| `_liveStockSelection` | 10679 | 3 | `_selectedStockRows` | `_moveTypeBarClick` |
| `_llenarFiltroDeEstado` | 10007 | 10 | `_he` | — |
| `_loadAiStatus` | 20340 | 5 | `_drawAiBox` `_h` `_sysLoad` `getAiStatus` `processMovement` | `_aiRemoveKey` `_aiSaveKey` `_aiShowForm` `_renderSystemTab` |
| `_loadBackupStatus` | 20618 | 5 | `_drawBackupBox` `_h` `_sysLoad` `getBackupStatus` `processMovement` | `_backupNow` `_renderSystemTab` `_toggleBackup` |
| `_loadCache` | 35761 | 9 | — | `loadDataFromGoogle` |
| `_loadDailyReport` | 19978 | 5 | `_drawDailyReport` `_h` `_sysLoad` `getDailyReportSettings` `processMovement` | `_renderSystemTab` `_saveDailyReport` |
| `_loadDismissed` | 26409 | 4 | — | `_dismissCfgAdd` `_recomputeCfgDeck` |
| `_loadImportHistory` | 21415 | 7 | `_drawImportHistory` `_h` `listImports` `processMovement` | `_drawImportHistory` |
| `_loadMatList` | 24254 | 17 | `_filterMatList` `_h` `_he` `listMaterials` `processMovement` | `_refrescarAjustesAbiertos` `_renderMaterialsTab` |
| `_loadMoreMovements` | 12130 | 6 | `_repintarSinSaltar` `renderMovements` | `renderMovements` |
| `_loadMoves` | 19537 | 6 | `_h` `_paintMoves` `_sysLoad` `manageMaterial` `processMovement` | `_renderSystemTab` |
| `_loadMovIdStatus` | 19897 | 16 | `_h` `_paintMovIdStatus` `_sysCacheGet` `_sysCachePut` `processMovement` | `_fillMovIds` `_renderSystemTab` |
| `_loadOlderHistoryClicked` | 12030 | 35 | `_btnBusy` `_h` `_repintarSinSaltar` `_rotuloHistorico` `_stripTags` `loadOlderHistory` `processMovement` `renderMovements` `showToast` | `_buscarTambienEnElArchivo` |
| `_loadSettings` | 18505 | 79 | `_drawErrorLog` `_drawPmDirectory` `_errLogFiltroActual` `_filterMatList` `_h` `_pmDirPoner` `_redrawSettingsWhenFree` `_refreshPmDatalist` `_renderSettingsTab` `_settingMsg` `getErrorLog` `getPmDirectory` `getSettings` `listMaterials` `processMovement` | `_locMarkDirty` `_refrescarAjustesAbiertos` `openSettingsModal` |
| `_loadSimDismissed` | 22946 | 4 | — | `_dismissSimGroup` `_renderSimilarGroups` |
| `_loadSpaceUsage` | 20449 | 8 | `_drawSpaceBox` `_h` `_sysLoad` `getSpaceUsage` `processMovement` | `_renderSystemTab` |
| `_loadTrash` | 19500 | 19 | `_h` `_paintTrash` `_sysCacheGet` `_sysCachePut` `manageMaterial` `processMovement` | `_emptyTrash` `_emptyTrashSeguir` `_renderSystemTab` `_restoreMovement` `_trashDrop` |
| `_loadUsersTable` | 34653 | 20 | `_h` `_he` `_renderUsersTable` `_sysCacheGet` `_sysCachePut` `getUsers` `processMovement` | `openUsersModal` |
| `_locacionesHuerfanas` | 22240 | 21 | `_normKey` | `_locAdoptarTodas` `_locBloqueHuerfanas` `renderWarehouseMap` |
| `_locAdoptar` | 22457 | 1 | `_locAdoptarVarias` | `_locBloqueHuerfanas` |
| `_locAdoptarTodas` | 22458 | 1 | `_locAdoptarVarias` `_locacionesHuerfanas` | `_locBloqueHuerfanas` |
| `_locAdoptarVarias` | 22460 | 20 | `_locBloqueHuerfanas` `_locCreate` | `_locAdoptar` `_locAdoptarTodas` |
| `_locBarra` | 22643 | 112 | `_barraMarcados` `_btnBusy` `_h` `_itemsBy` `_locDelete` `_locEntrada` `_locLabelsPrint` `_locMarcadas` `_locMoverA` `_locUsage` `_locWhyKept` `_mergeFailed` `_redrawLocGroups` `_rowLeaveAll` `_showConfirm` `_trasMoverLoc` `loadDataFromGoogle` `mergeLocations` `processMovement` `refreshDropdowns` | `_wireLocMerge` |
| `_locBloqueHuerfanas` | 22413 | 38 | `_escAttr` `_he` `_locAdoptar` `_locAdoptarTodas` `_locacionesHuerfanas` `_normKey` | `_locAdoptarVarias` `_renderLocationsTab` |
| `_locCreate` | 22481 | 57 | `_locMarkDirty` `_locTypesInOrder` `_redrawLocGroups` `showToast` | `_locAdoptarVarias` `_renderLocationsTab` |
| `_locDelete` | 22373 | 17 | `_locEntrada` `_locUsage` `_locWhyKept` `showToast` | `_locBarra` |
| `_locDeleteGroup` | 22556 | 20 | `_locMarkDirty` `_redrawLocGroups` `_showConfirm` | `_renderLocGroup` |
| `_locEntrada` | 22618 | 5 | — | `_locBarra` `_locDelete` `_locMoverA` |
| `_lockById` | 30412 | 5 | — | `_doUnlockMaterial` `unlockMaterialConfirm` |
| `_lockLines` | 10041 | 10 | — | `renderStock` |
| `_locLabelHtml` | 33382 | 10 | `_he` `_locLabelQrTexto` `qrSvg` | `_locSheetHtml` |
| `_locLabelQrTexto` | 33374 | 7 | — | `_locLabelHtml` |
| `_locLabelsPrint` | 33885 | 33 | `_locSheetHtml` `_showConfirm` `showToast` | `_locBarra` |
| `_locMarcadas` | 22613 | 4 | — | `_locBarra` |
| `_locMarkDirty` | 22828 | 60 | `_btnBusy` `_btnLabel` `_h` `_loadSettings` `processMovement` `refreshDropdowns` `renderAll` `saveLocationLayout` `showToast` | `_locCreate` `_locDeleteGroup` `_locRenameGroup` `_locSortGroup` `_trasMoverLoc` `_wireLocDnD` |
| `_locMoverA` | 22759 | 6 | `_locEntrada` | `_locBarra` |
| `_locRenameGroup` | 22539 | 16 | `_locMarkDirty` `_locTypesInOrder` `_redrawLocGroups` `_showPrompt` | `_renderLocGroup` |
| `_locSheetHtml` | 33399 | 10 | `_locLabelHtml` | `_locLabelsPrint` |
| `_locShowNew` | 22391 | 12 | — | `_renderLocationsTab` |
| `_locSortGroup` | 22577 | 14 | `_locMarkDirty` `_locTypesInOrder` `_redrawLocGroups` | `_renderLocGroup` |
| `_locTypesInOrder` | 22138 | 12 | — | `_locCreate` `_locRenameGroup` `_locSortGroup` `_redrawLocGroups` |
| `_locUsage` | 22262 | 27 | — | `_locBarra` `_locDelete` `_redrawLocGroups` |
| `_locWhyKept` | 22293 | 8 | — | `_locBarra` `_locDelete` `_renderLocGroup` |
| `_lvReasons` | 10794 | 12 | `nt` | `_levelsCell` |
| `_marcarAplazable` | 15177 | 10 | `_hayMasEscrituras` | `_acWrite` `_doDeleteMovementRow` |
| `_marcarGuardando` | 25436 | 10 | `_filaFantasma` `_limpiarGuardando` `showToast` | `_cerrarYSeguir` `_vacDeshacerAhora` `_vacSubmit` |
| `_marcarSitioDeFuera` | 27331 | 14 | `_quitarAvisoUbic` `_sugApuntarA` | `setModalType` |
| `_markArrivedFromPopup` | 34466 | 26 | `_syncEntryOffer` `openIncomingModal` `showTab` `showToast` | — |
| `_matBarra` | 24328 | 61 | `_barraMarcados` `_btnBusy` `_matCall` `_matCatDe` `_matMarcados` `_showConfirm` `_showPrompt` `showToast` | `_filterMatList` |
| `_matCall` | 24417 | 24 | `_acWrite` `_applyMatChangeLocally` `_h` `_humanErr` `_matItemEls` `_matSetBusy` `_rowLeaveAll` `_settingMsg` `loadDataFromGoogle` `manageMaterial` | `_matBarra` |
| `_matCatDe` | 24323 | 4 | — | `_matBarra` |
| `_matItemEls` | 24485 | 12 | — | `_matCall` |
| `_matLineTpl` | 16118 | 104 | `_canSeeCosts` `_catHelperHtml` `_checkIncomingSuggest` `_checkPriceChange` `_costLabelFor` `_matLineUnitOpts` `_syncCostLabel` `_syncCostZeroHint` `_syncPackCostMath` `addLocRowMat` `removeMatLine` `updateMatLineNameList` | `addMatLine` |
| `_matLineUnitOpts` | 15836 | 10 | — | `_matLineTpl` |
| `_matMarcados` | 24315 | 5 | — | `_matBarra` |
| `_matSetBusy` | 24456 | 22 | `_settingMsg` | `_matCall` |
| `_maybeOfferCfgAdd` | 26326 | 26 | `_anclaDeCampo` `_cfgAddInline` `_cfgKnownValues` `_clearCfgHint` `_clearTypedCfgValue` `_noteTypedCfgValue` | — |
| `_mdyToIso` | 32458 | 4 | — | `buildDocMap` |
| `_mediaPreviewDownload` | 30160 | 9 | — | — |
| `_mediaPreviewOpenTab` | 30156 | 3 | — | — |
| `_medirBarras` | 35920 | 5 | — | `_barraArriba` |
| `_mergedHidden` | 8213 | 22 | `_eraDeLaMisma` | `_colHidden` |
| `_mergeFailed` | 14999 | 9 | `_btnLabel` `_humanErr` `_isBusyError` `showToast` | `_catBarra` `_cfgPickBarra` `_locBarra` `_wireSimilarGroups` |
| `_mesesDesde` | 39525 | 7 | — | `_avisoDeAntiguedad` |
| `_migratedHidden` | 8249 | 12 | `_colCfg` | `_colHidden` |
| `_mismoSitio` | 14846 | 6 | `_stripTags` `showToast` | `_errorConocido` |
| `_mismoValor` | 19007 | 5 | — | `_ofrecerCorregirLaEntrada` |
| `_monItemHtml` | 30729 | 20 | `_escAttr` `_he` | `_monSectionHtml` `_renderMonitor` |
| `_monMarcarEstados` | 30986 | 18 | — | `_monPintarResumen` |
| `_monPintarResumen` | 30925 | 38 | `_alertasDeStock` `_monMarcarEstados` `_qty` | `_monToggleItem` `_renderMonitor` |
| `_monSectionHtml` | 30750 | 5 | `_monItemHtml` `catBadge` | `_renderMonitor` |
| `_monToggleCat` | 30796 | 5 | `_renderMonitor` | — |
| `_monToggleItem` | 30804 | 30 | `_escAttr` `_he` `_monPintarResumen` `nt` | — |
| `_mostrarInvitar` | 35066 | 4 | — | `editUser` `resetUserForm` |
| `_mountRowMode` | 7800 | 1 | `_applyRowMode` | — |
| `_movCanAct` | 12176 | 4 | — | `_updateMovActionBar` `renderMovements` |
| `_moveFormProblem` | 7531 | 149 | `_moveSectionVisible` `_qty` `_readAdjust` | `_updateMoveSubmitState` |
| `_moveModalHasData` | 25515 | 12 | — | `closeMoveModalGuarded` |
| `_moveNameEl` | 29875 | 17 | — | `_focusMoveName` |
| `_moveSectionVisible` | 7526 | 4 | — | `_moveFormProblem` |
| `_moveTypeBarClick` | 29906 | 33 | `_applyMoveMaterial` `_countMoveMaterialLines` `_fillExitLinesFrom` `_focusMoveName` `_liveStockSelection` `_prefillMoveModalMaterial` `_readMoveMaterial` `setModalType` `showToast` | — |
| `_movPorClave` | 12599 | 15 | `_movsTodos` | `_doDeleteMovementRow` `deleteMovementRow` `openEditMovModal` |
| `_movRowEl` | 36435 | 10 | — | `_doDeleteMovementRow` |
| `_movRowIndexAt` | 19260 | 1 | — | `_spotMovementRows` |
| `_movsMasNuevoPrimero` | 11303 | 23 | — | `renderMovements` |
| `_movsTodos` | 12584 | 3 | — | `_movPorClave` `_selectedMovements` `exportMovementsCSV` `renderMovements` |
| `_normKey` | 7343 | 11 | — | `_boneyardDe` `_buscarGemelo` `_checkPriceChange` `_exitLiveNotice` `_findLock` `_locBloqueHuerfanas` `_locacionesHuerfanas` `_preciosDeLaCategoria` `_readAdjust` `_rebuildLocksIndex` `_refreshOpenRackDrawer` `_renderPricesTab` `_reservaImpide` `_reservasActivas` `_reservasDeEstante` `_shortStockFix` `_soleRackFor` `_vacClave` `_vacDestinos` `_vacSubmit` `autoFillExitMatRows` `autoFillExitRows` `checkStock` `openReassignModal` `renderStats` `renderTransferLocPicker` `renderWarehouseMap` `submitMultiExit` `syncExitRackAvail` `validateExitRows` `validateTransferRows` |
| `_noteTypedCfgValue` | 26363 | 13 | `_cfgKey` `_recomputeCfgDeck` | `_maybeOfferCfgAdd` |
| `_nudgeMissing` | 9342 | 7 | — | `_nudgeSetUpNow` `_nudgeSettingsClosed` `_showSetupNudge` |
| `_nudgeQuietFor` | 9353 | 7 | — | `_dismissNudge` `_nudgeSettingsClosed` |
| `_nudgeSettingsClosed` | 9395 | 16 | `_nudgeMissing` `_nudgeQuietFor` `_nudgeStep` `_showSetupNudge` | `closeModal` |
| `_nudgeSetUpNow` | 9388 | 6 | `_nudgeMissing` `openSettingsModal` | `_showSetupNudge` |
| `_nudgeStep` | 9350 | 3 | — | `_nudgeSettingsClosed` |
| `_numMiles` | 21320 | 3 | — | `_commitImport` `_impPintarTabla` |
| `_nvAlArrancar` | 39085 | 13 | `_nvGuardar` `_nvPintarPunto` `_nvVista` `abrirNovedades` | `loadDataFromGoogle` |
| `_nvEnlace` | 38903 | 3 | — | `_nvPintar` |
| `_nvEsDeFabrica` | 38920 | 4 | — | `_nvPintar` |
| `_nvFila` | 38925 | 12 | — | `_nvPintar` |
| `_nvGuardar` | 38878 | 3 | — | `_nvAlArrancar` `abrirNovedades` |
| `_nvHayNovedad` | 38885 | 4 | `_nvVista` | `_nvPintarPunto` |
| `_nvPintar` | 38938 | 116 | `_nvEnlace` `_nvEsDeFabrica` `_nvFila` `cerrarNovedades` | `abrirNovedades` |
| `_nvPintarPunto` | 38890 | 7 | `_nvHayNovedad` | `_nvAlArrancar` `abrirNovedades` `cerrarNovedades` |
| `_nvVista` | 38875 | 3 | — | `_nvAlArrancar` `_nvHayNovedad` |
| `_offerAlsoArrived` | 34238 | 33 | `_alsoArrivedCandidates` `_escAttr` `_he` `_incDateLabel` `_qtyText` | `submitMultiEntry` |
| `_offerSetupIfUnconfigured` | 8803 | 11 | `getSetupState` `wizStart` | `loadDataFromGoogle` |
| `_ofrecerCorregirLaEntrada` | 19036 | 69 | `_entradasDeLaEntrega` `_mismoValor` `_propagarALaEntrada` `_showConfirm` `_valorLegible` `showToast` | `saveIncomingItem` |
| `_onImportFileChange` | 20897 | 30 | `_limpiarFicheroImport` `_parseImportSheet` `_proPitch` `_readFileAsBase64` | `_renderImportTab` |
| `_onIncFileChange` | 32120 | 14 | `_escAttr` `_he` | — |
| `_onReportIssuePhotos` | 9697 | 12 | `_renderReportIssuePreview` `getBase64` `showToast` | — |
| `_onShieldKeydown` | 25247 | 10 | `_topOpenOverlay` | `_initModalShield` |
| `_openLabels` | 33919 | 88 | `_he` `_labelsDone` `_labelsPintarPapel` `_labelsRedraw` `_qtyText` | `printSelectedLabels` `submitMultiEntry` `submitReassign` |
| `_openSystemActivity` | 18925 | 9 | `openSettingsModal` `showToast` | `_paintDeck` |
| `_ordenarCatalogos` | 7388 | 10 | — | `_applyData` |
| `_origProjDeducido` | 15328 | 16 | — | — |
| `_origProjMostrar` | 13561 | 23 | `_sugApuntarA` | `_boneyardSync` `setModalType` |
| `_overdueThisWeek` | 32645 | 9 | `_incStillPending` `_weekBounds` | `openWeekSchedule` `showMorningPopup` |
| `_ownsLabelKey` | 8290 | 3 | — | `finishColEdit` `resetColEdit` |
| `_packAsk` | 15959 | 63 | `_escAttr` `_he` `_packSave` | `_syncPackNote` |
| `_packFactor` | 15874 | 13 | `_isPackUnit` `_packKeyJs` | `_entryUnitCost` `_packsPanelAdd` `_syncCostLabel` `_syncPackCostMath` `_syncPackNote` |
| `_packKeyJs` | 15868 | 3 | — | `_packFactor` `_packSave` `_packsPanelAdd` `_packsPanelDelete` `_packsPanelEdit` |
| `_packSave` | 16023 | 32 | `_h` `_packKeyJs` `_syncCostLabel` `processMovement` `saveMaterialPack` | `_packAsk` |
| `_packsPanelAdd` | 24094 | 95 | `_btnBusy` `_btnReset` `_escAttr` `_h` `_he` `_packFactor` `_packKeyJs` `_renderPacksPanel` `processMovement` `saveMaterialPack` | `_renderPacksPanel` |
| `_packsPanelDelete` | 24220 | 26 | `_btnBusy` `_btnDone` `_h` `_packKeyJs` `_renderPacksPanel` `_showConfirm` `deleteMaterialPack` `processMovement` | `_renderPacksPanel` |
| `_packsPanelEdit` | 24190 | 29 | `_h` `_packKeyJs` `_renderPacksPanel` `_showPrompt` `processMovement` `saveMaterialPack` | `_renderPacksPanel` |
| `_packsPanelRows` | 23989 | 19 | — | `_renderPacksPanel` |
| `_paintDeck` | 26548 | 143 | `_cfgAddAll` `_cfgCardAction` `_dismissSysCard` `_openSystemActivity` `_todoDo` `_todoDrop` | `_renderCfgDeck` `_renderSysDeck` `_renderTodoDeck` |
| `_paintMoves` | 19544 | 23 | `_he` `_vacDeshacer` | `_loadMoves` `_vacDeshacerAhora` |
| `_paintMovIdStatus` | 19914 | 14 | `_fillMovIds` | `_loadMovIdStatus` |
| `_paintTrash` | 19568 | 95 | `_emptyTrash` `_escAttr` `_fmtWhen` `_he` `_restoreMovement` `_userInlineHtml` | `_loadTrash` `_trashDrop` |
| `_parseDocLinksList` | 25533 | 12 | — | `openAttachModal` |
| `_parseImportSheet` | 20928 | 25 | `_h` `_he` `_importSheetPickerHtml` `_renderImportPreview` `_wireImportSheetPicker` `parseImportFile` `processMovement` | `_onImportFileChange` `_wireImportSheetPicker` |
| `_personFollow` | 24842 | 8 | `_floatPlace` `_personHide` | — |
| `_personHide` | 24825 | 5 | — | `_personFollow` `_personSoftHide` |
| `_personLabel` | 8628 | 3 | `_personName` | `renderProjectView` |
| `_personName` | 8620 | 5 | — | `_personLabel` `_personShow` `_userCellHtml` `_userInlineHtml` |
| `_personNode` | 24758 | 12 | `_personSoftHide` | `_personShow` |
| `_personShow` | 24771 | 46 | `_escAttr` `_floatPlace` `_he` `_personName` `_personNode` | — |
| `_personSoftHide` | 24820 | 4 | `_personHide` | `_personNode` |
| `_pickFileForAI` | 34515 | 14 | — | `aiExtractFromIncoming` `aiExtractFromModal` |
| `_pintarAjustes` | 21623 | 85 | `_basicApagarAjuste` `_cfgAdd` `_cfgPickWire` `_equisTrasPintar` `_firmaDeAjustes` `_he` `_renderCategoriesTab` `_renderCompanyTab` `_renderErrorLogTab` `_renderImportTab` `_renderLocationsTab` `_renderMaterialsTab` `_renderPermissionsTab` `_renderPmDirectoryTab` `_renderPricesTab` `_renderSimilarGroups` `_renderSystemTab` `_syncSettingsTabButtons` `_wireSimilarGroups` | `_renderSettingsTab` |
| `_pintarGuardado` | 9857 | 17 | `renderMovements` | `submitMultiEntry` `submitMultiExit` `submitReassign` |
| `_pintarSiCambia` | 12116 | 6 | — | `openRackDrawer` `renderMovements` `renderWarehouseMap` |
| `_pintarVersionAjustes` | 39262 | 4 | `_lineaVersion` | `_setAccountIdentity` `openSettingsModal` |
| `_plegarCamposSinUso` | 13938 | 37 | `_camposMas` `_camposSinUso` | `_abrirCamposMas` `setModalType` |
| `_plegarConfundibles` | 14522 | 5 | — | `_buscarGemelo` |
| `_pmDirAdd` | 23466 | 13 | `_h` `_renderPmDirectoryTab` `_stripTags` `managePmDirectory` `processMovement` `showToast` | `_drawPmDirectory` |
| `_pmDirBarra` | 23446 | 19 | `_barraMarcados` `_pmDirDelete` `_pmDirMarcados` | `_drawPmDirectory` |
| `_pmDirDelete` | 23487 | 41 | `_h` `_itemsBy` `_renderPmDirectoryTab` `_rowLeaveAll` `_showConfirm` `_stripTags` `managePmDirectory` `processMovement` `showToast` | `_pmDirBarra` |
| `_pmDirMarcados` | 23440 | 5 | — | `_pmDirBarra` |
| `_pmDirPoner` | 23388 | 3 | — | `_initMultiMatSection` `_loadSettings` `_renderPmDirectoryTab` |
| `_ponerEquis` | 38119 | 49 | `_equisAncho` | `_equisTrasPintar` `applyRoleUI` |
| `_ponerUbicacion` | 14757 | 22 | `_esCampoDeUbicacion` `showToast` | `_ubicacionDesconocida` |
| `_porUnidadDeMedida` | 10229 | 11 | — | `renderStats` |
| `_positionSuggestBox` | 17648 | 14 | — | `_checkExitMatSuggest` `_checkIncomingSuggest` `_checkStockSuggest` `_fueraSugerir` |
| `_precioCambio` | 23897 | 11 | — | `_preciosFiltrar` |
| `_preciosCambiarCat` | 23764 | 4 | `_preciosPintarCuerpo` | `_renderPricesTab` |
| `_preciosDeLaCategoria` | 23772 | 28 | `_normKey` | `_preciosFiltrar` `_preciosPintarCuerpo` |
| `_preciosFiltrar` | 23843 | 48 | `_escAttr` `_guardarPrecio` `_he` `_precioCambio` `_preciosDeLaCategoria` | `_guardarPrecio` `_preciosPintarCuerpo` |
| `_preciosPintarCuerpo` | 23801 | 41 | `_he` `_preciosDeLaCategoria` `_preciosFiltrar` | `_guardarPrecio` `_preciosCambiarCat` `_renderPricesTab` |
| `_prefillMoveModalMaterial` | 29940 | 53 | `_syncAdjustCount` `addTransferRow` `checkStock` `renderTransferLocPicker` `syncExitMatTotal` `syncExitRackAvail` `updateExitMatNameList` `validateTransferRows` | `_escHacer` `_moveTypeBarClick` `_rdwMoveFromDrawer` |
| `_prepararRanurasDeUbicacion` | 27415 | 10 | `_esCampoDeUbicacion` `_ranuraDeUbicacion` | `_sugArrancar` |
| `_primeraUbicacionMala` | 14447 | 11 | `_esCampoDeUbicacion` `_ubicacionNoExiste` | `submitMultiEntry` |
| `_primerGemelo` | 14555 | 16 | `_buscarGemelo` | `submitMultiEntry` |
| `_privDeliver` | 11185 | 9 | `_privLater` | `_privPump` |
| `_privImgTag` | 11220 | 13 | `_fetchPrivateFile` `_he` | `_incRowHtml` `_renderAttachExistingDocs` `openIncomingModal` `renderDocLinks` `renderStock` |
| `_privLater` | 11134 | 1 | — | `_fetchPrivateFile` `_privDeliver` |
| `_privPump` | 11136 | 48 | `_fetchPrivateFile` `_privDeliver` `getPrivateFileData` `getPrivateFileThumbnail` | `_fetchPrivateFile` |
| `_progEnd` | 36869 | 8 | `_progFinish` | `_commitImport` `_emptyTrash` `_emptyTrashSeguir` `_handleRackPhotoFileChange` `_quitarFotoDeEstante` `_tandaPaso` `_undoImport` |
| `_progFinBorrado` | 36792 | 6 | — | `_borrarEnTanda` `_progStart` |
| `_progFinDesactivados` | 36812 | 6 | — | `toggleSelectedUsers` |
| `_progFinish` | 36966 | 27 | `_progPararQuitar` | `_progEnd` `_progStep` `_tandaPaso` |
| `_progFinListas` | 36806 | 5 | — | `_cfgAddAll` `_cfgCardAction` |
| `_progFinLlegadas` | 36826 | 6 | — | `_alsoArrivedSave` |
| `_progFinReactivados` | 36819 | 6 | — | `toggleSelectedUsers` |
| `_progFinRestaurado` | 36799 | 6 | — | `_restoreMovement` |
| `_progHide` | 36880 | 11 | `_progPararQuitar` | — |
| `_progPaint` | 36952 | 13 | — | `_progStart` `_progStep` `_progStepN` |
| `_progPararOfrecer` | 36928 | 15 | — | `_borrarEnTanda` |
| `_progPararQuitar` | 36944 | 7 | — | `_progFinish` `_progHide` `_tandaPaso` |
| `_progStart` | 36841 | 16 | `_progFinBorrado` `_progPaint` | `_alsoArrivedSave` `_borrarEnTanda` `_cfgAddAll` `_cfgCardAction` `_commitImport` `_emptyTrash` `_handleRackPhotoFileChange` `_quitarFotoDeEstante` `_restoreMovement` `_undoImport` `deleteMovementRow` `deleteSelectedMovements` `toggleSelectedUsers` |
| `_progStep` | 36892 | 6 | `_progFinish` `_progPaint` | `_acWrite` `_cfgAddAll` `_cfgCardAction` `_doDeleteMovementRow` |
| `_progStepN` | 36905 | 5 | `_progPaint` | `_tandaPaso` |
| `_promptCancel` | 39401 | 4 | — | `_promptOk` |
| `_promptOk` | 39392 | 8 | `_promptCancel` | — |
| `_propagarALaEntrada` | 19117 | 30 | `_aplicarStockDelServidor` `_h` `_stripTags` `_terminarPropagacion` `modifyMovement` `processMovement` `showToast` | `_ofrecerCorregirLaEntrada` |
| `_proPitch` | 37907 | 37 | `_he` `_proToast` `_proUrl` | `_basicApagarZona` `_basicCandado` `_basicPestanaFuera` `_onImportFileChange` `openLockModal` |
| `_proToast` | 38044 | 50 | `_he` `_proToastContar` `_proToastIrse` `_proUrl` | `_proPitch` |
| `_proToastContar` | 38039 | 4 | `_proToastIrse` | `_proToast` |
| `_proToastIrse` | 38032 | 6 | — | `_proToast` `_proToastContar` |
| `_proUrl` | 37969 | 3 | — | `_proPitch` `_proToast` |
| `_puedeAbrirAjustes` | 7449 | 4 | — | `abrirAjustesEn` `applyRoleUI` `renderWarehouseMap` |
| `_pulseFail` | 39897 | 3 | `setConnStatus` | `_pulseOnce` |
| `_pulseInterval` | 39811 | 4 | — | `_pulseSchedule` |
| `_pulseOk` | 39854 | 39 | `loadDataFromGoogle` `renderActiveUsers` `setConnStatus` | `_pulseOnce` |
| `_pulseOnce` | 39816 | 35 | `_pulseFail` `_pulseOk` `heartbeat` `pulse` | `_pulseSchedule` |
| `_pulseSchedule` | 39916 | 8 | `_pulseInterval` `_pulseOnce` `pulse` | — |
| `_qty` | 32489 | 4 | — | `_exitLiveNotice` `_impFilaCon` `_monPintarResumen` `_moveFormProblem` `_shortStockFix` `_vacElegidas` `addTransferRowFromChip` `saveMonitorSettings` `submitMultiEntry` `submitMultiExit` `syncExitMatTotal` `syncExitRackAvail` `syncMatLineQty` `updateExitTotal` `updateLocTotal` `updateMultiExitTotal` `updateMultiMatTotal` `updateNotifyPreview` `validateExitRows` `validateTransferRows` |
| `_qtyText` | 32499 | 4 | — | `_exitLiveNotice` `_incDupFilas` `_labelHtml` `_offerAlsoArrived` `_openLabels` `_renderTodoDeck` `_reservasTiraHtml` `_syncCfgBell` `syncExitMatTotal` `syncMatLineQty` `updateExitTotal` `updateLocTotal` `updateMultiExitTotal` `updateMultiMatTotal` `updateNotifyPreview` |
| `_quienGuardar` | 38186 | 25 | `_setAccountIdentity` `closeModal` `saveBasicIdentity` `showToast` | — |
| `_quienPreguntar` | 38177 | 4 | — | `_applyData` |
| `_quienSaltar` | 38182 | 3 | `closeModal` | — |
| `_quitarAvisoUbic` | 27426 | 4 | `_ranuraDeUbicacion` | `_avisarUbicacion` `_avisarUbicacionAlParar` `_marcarSitioDeFuera` |
| `_quitarFotoDeEstante` | 30247 | 34 | `_h` `_progEnd` `_progStart` `_showConfirm` `_stripTags` `deleteRackPhoto` `processMovement` `renderStock` `renderWarehouseMap` `showToast` | — |
| `_quitarMovimientosPorId` | 12564 | 9 | `renderAll` | `_tandaPaso` |
| `_ranuraDeUbicacion` | 27397 | 13 | `_anclaDeAviso` | `_avisarUbicacion` `_prepararRanurasDeUbicacion` `_quitarAvisoUbic` `_sugArrancar` |
| `_raSyncDesde` | 29560 | 29 | — | `openReassignModal` |
| `_rdwBoton` | 28311 | 12 | `_escAttr` | `openRackDrawer` |
| `_rdwMoveFromDrawer` | 29685 | 23 | `_findLock` `_prefillMoveModalMaterial` `_resvImpideDialogo` `_syncMoveTypeBarForRdw` `closeRackDrawer` `openMoveModal` | — |
| `_rdwReassignFromDrawer` | 28589 | 13 | `_findLock` `_resvImpideDialogo` `closeRackDrawer` `openReassignModal` | — |
| `_rdwTitle` | 28533 | 8 | — | `_rdwTitleRack` `_toggleRdwActions` `openRackDrawer` |
| `_rdwTitleRack` | 28542 | 3 | `_rdwTitle` | `_toggleRdwActions` |
| `_reabrirConLoEscrito` | 25468 | 7 | `_flashModalHeader` `_setModalBusy` | `submitMultiEntry` |
| `_readAdjust` | 14029 | 60 | `_normKey` | `_moveFormProblem` `_syncAdjustCount` `_syncMoveMatTotal` |
| `_readFileAsBase64` | 34504 | 10 | — | `_onImportFileChange` `aiExtractFromIncoming` `aiExtractFromModal` `saveIncomingItem` |
| `_readMoveMaterial` | 29756 | 34 | — | `_moveTypeBarClick` |
| `_rebuildLocksIndex` | 7225 | 6 | `_normKey` | `_aplicarCandados` `_applyData` `_doUnlockMaterial` `_rehacerReserva` `submitLockMaterial` |
| `_rebuildStockNow` | 18603 | 17 | `_btnBusy` `_btnLabel` `_h` `_stripTags` `loadDataFromGoogle` `processMovement` `showToast` | `_renderSystemTab` |
| `_recomputeCfgDeck` | 26419 | 47 | `_cfgKey` `_cfgKnownValues` `_loadDismissed` `_renderCfgDeck` | `_cfgAddAll` `_cfgCardAction` `_clearTypedCfgValue` `_noteTypedCfgValue` `refreshDropdowns` |
| `_redrawLocGroups` | 22592 | 10 | `_locTypesInOrder` `_locUsage` `_renderLocGroup` `_wireLocDnD` `_wireLocMerge` | `_locBarra` `_locCreate` `_locDeleteGroup` `_locRenameGroup` `_locSortGroup` `_renderLocationsTab` `_trasMoverLoc` `_wireLocDnD` |
| `_redrawSettingsWhenFree` | 18341 | 12 | `_repintarAjustesSinSaltar` `_settingsFocusInPanel` | `_loadSettings` `_refrescarAjustesAbiertos` |
| `_refrescarAjustesAbiertos` | 18443 | 61 | `_ajustesAbiertos` `_firmaDeAjustes` `_hayMasEscrituras` `_loadMatList` `_loadSettings` `_redrawSettingsWhenFree` | `renderAll` |
| `_refrescarErrorLog` | 23181 | 20 | `_drawErrorLog` `_errLogFiltroActual` `_errorLogFilasNuevas` `_errorLogMeterArriba` `_h` `_he` `getErrorLog` `processMovement` | `_drawErrorLog` `_renderErrorLogTab` |
| `_refreshCatHelpers` | 7515 | 6 | — | `closeModal` `refreshCategoryDropdowns` |
| `_refreshMorningPopup` | 34343 | 35 | `_isoDate` `_thisWeeksDeliveries` `showMorningPopup` | `renderAll` |
| `_refreshOpenExitForm` | 16816 | 10 | `_exitLiveNotice` `syncExitMatTotal` `syncExitRackAvail` | `loadDataFromGoogle` |
| `_refreshOpenRackDrawer` | 35821 | 23 | `_buildRackMap` `_normKey` `closeRackDrawer` `openRackDrawer` `showToast` | `_applyData` |
| `_refreshPmDatalist` | 18588 | 5 | `_he` | `_initMultiMatSection` `_loadSettings` |
| `_refreshSimHeader` | 23024 | 9 | — | `_wireSimilarGroups` |
| `_rehacerReserva` | 30317 | 26 | `_acWrite` `_h` `_humanErr` `_rebuildLocksIndex` `_repintarTrasReserva` `_stripTags` `lockMaterial` `showToast` | `_doUnlockMaterial` |
| `_releaseMediaPreviewBlob` | 30170 | 3 | — | `closeMediaPreview` `openMediaPreview` |
| `_reloadWhenIdle` | 15092 | 15 | `loadDataFromGoogle` | `_alsoArrivedSave` `_cierreDeTanda` `_doDeleteMovementRow` `_dqApply` `_restoreMovement` `_submitAttachmentYa` `_terminarPropagacion` `saveIncomingItem` `submitMultiEntry` `submitMultiExit` `submitReassign` |
| `_removeReportIssuePhoto` | 9721 | 4 | `_renderReportIssuePreview` | `_renderReportIssuePreview` |
| `_renderAttachExistingDocs` | 25546 | 28 | `_he` `_privImgTag` `_toggleAttachRemove` `extractDriveId` | `_toggleAttachRemove` `openAttachModal` |
| `_renderCategoriesTab` | 21999 | 37 | `_catBarra` `_cfgAdd` `_escAttr` `_he` `nt` | `_pintarAjustes` |
| `_renderCfgDeck` | 26692 | 55 | `_cfgKey` `_cfgKnownValues` `_cfgScheduleDim` `_cfgWake` `_he` `_paintDeck` `_syncCfgBell` | `_recomputeCfgDeck` `_unqueueCfgAdd` |
| `_renderCompanyTab` | 18786 | 61 | `_coClearLogo` `_coCurrentLogoUrl` `_coLogoBoxHtml` `_coLogoPick` `_coUndoLogo` `_escAttr` `_infoIc` `_saveCompanyProfile` `_vigilarGuardar` | `_coClearLogo` `_coLogoPick` `_coUndoLogo` `_pintarAjustes` `_saveCompanyProfile` |
| `_renderEmailDrafts` | 32302 | 30 | `_eiSave` `_eiSkip` `_eiSyncMode` `_escAttr` `_he` | `runEmailImport` |
| `_renderErrorLogTab` | 23164 | 12 | `_drawErrorLog` `_refrescarErrorLog` | `_pintarAjustes` |
| `_renderImportPreview` | 21048 | 27 | `_impCabecera` `_impPintarTabla` `_wireImportSheetPicker` | `_parseImportSheet` |
| `_renderImportTab` | 20787 | 78 | `_downloadImportTemplate` `_drawImportHistory` `_limpiarFicheroImport` `_onImportFileChange` | `_pintarAjustes` |
| `_renderLocationsTab` | 22151 | 51 | `_locBloqueHuerfanas` `_locCreate` `_locShowNew` `_redrawLocGroups` | `_pintarAjustes` |
| `_renderLocGroup` | 22302 | 59 | `_escAttr` `_he` `_locDeleteGroup` `_locRenameGroup` `_locSortGroup` `_locWhyKept` `_reservasDeEstante` | `_redrawLocGroups` |
| `_renderMaterialsTab` | 23958 | 16 | `_filterMatList` `_loadMatList` `_renderPacksPanel` | `_pintarAjustes` |
| `_renderMonitor` | 30756 | 39 | `_escAttr` `_he` `_monItemHtml` `_monPintarResumen` `_monSectionHtml` `_shrinkMonitorNames` `nt` | `_monToggleCat` `monitorSelectAll` `openMonitorModal` |
| `_renderPacksPanel` | 24009 | 64 | `_he` `_packsPanelAdd` `_packsPanelDelete` `_packsPanelEdit` `_packsPanelRows` `catBadge` | `_packsPanelAdd` `_packsPanelDelete` `_packsPanelEdit` `_renderMaterialsTab` |
| `_renderPermissionsTab` | 18666 | 70 | `_escAttr` `_he` `_infoIc` `_savePermSwitch` `_saveWarehouseRoleLabel` `_vigilarGuardar` | `_pintarAjustes` `_saveWarehouseRoleLabel` |
| `_renderPmDirectoryTab` | 23392 | 9 | `_drawPmDirectory` `_h` `_he` `_pmDirPoner` `getPmDirectory` `processMovement` | `_pintarAjustes` `_pmDirAdd` `_pmDirDelete` |
| `_renderPricesTab` | 23732 | 31 | `_canSeeCosts` `_escAttr` `_he` `_normKey` `_preciosCambiarCat` `_preciosPintarCuerpo` | `_pintarAjustes` |
| `_renderReportIssuePreview` | 9710 | 10 | `_escAttr` `_removeReportIssuePhoto` | `_onReportIssuePhotos` `_removeReportIssuePhoto` `openReportIssueModal` |
| `_renderSettingsTab` | 21618 | 4 | `_devolverLosQueSiguen` `_pintarAjustes` | `_applyCfgChangeLocally` `_loadSettings` `_repintarAjustesSinSaltar` `openSettingsModal` `switchSettingsTab` |
| `_renderSimilarGroups` | 22957 | 62 | `_cfgSimilar` `_he` `_loadSimDismissed` `_simGroupKey` | `_pintarAjustes` |
| `_renderSysDeck` | 36243 | 42 | `_cfgScheduleDim` `_cfgWake` `_fmtWhen` `_he` `_paintDeck` `_syncCfgBell` | `_announceSystemActivity` `_dismissSysCard` |
| `_renderSystemTab` | 19262 | 233 | `_applySysActSpot` `_basicApagarSecciones` `_drawDataCheck` `_fmtWhen` `_he` `_infoIc` `_loadAiStatus` `_loadBackupStatus` `_loadDailyReport` `_loadMovIdStatus` `_loadMoves` `_loadSpaceUsage` `_loadTrash` `_rebuildStockNow` `_runDataCheck` `_saveArchiveCutoff` `_sysActId` `_sysActRefHtml` `_sysCajaInicial` `_sysCargarSiAbierta` | `_pintarAjustes` |
| `_renderTodoDeck` | 36213 | 29 | `_cfgScheduleDim` `_cfgWake` `_fmtWhen` `_he` `_paintDeck` `_qtyText` `_syncCfgBell` `_todoLoad` | `_announceSystemActivity` `_todoAdd` `_todoDo` `_todoDrop` |
| `_renderUsersTable` | 34789 | 50 | `_escAttr` `_he` `_roleBadge` `_syncUsrSelectAll` `_updateUsrActionBar` `toggleUsrSelect` | `_guardarUsuario_` `_loadUsersTable` `deleteUserPermanently` `toggleSelectedUsers` |
| `_repintarAjustesSinSaltar` | 18431 | 11 | `_renderSettingsTab` | `_redrawSettingsWhenFree` |
| `_repintarCajonSiProcede` | 28365 | 6 | `openRackDrawer` | `_doUnlockMany` `_repintarTrasReserva` `submitLockMaterial` |
| `_repintarSinSaltar` | 12123 | 6 | — | `_loadMoreMovements` `_loadOlderHistoryClicked` |
| `_repintarTrasReserva` | 30460 | 11 | `_repintarCajonSiProcede` `openMoveContents` `renderStock` `renderWarehouseMap` | `_doUnlockMaterial` `_rehacerReserva` |
| `_reportClientError` | 7142 | 10 | `_h` `_isForeignError` `logClientError` `processMovement` | — |
| `_reservaImpide` | 14873 | 22 | `_normKey` `_resvImpideDialogo` `_stripTags` `showToast` | `_errorConocido` |
| `_reservasActivas` | 7252 | 49 | `_normKey` | `_reservasDeEstante` `_reservasResumen` `releaseEmptyReservationsConfirm` |
| `_reservasDeEstante` | 7317 | 4 | `_normKey` `_reservasActivas` | `_renderLocGroup` |
| `_reservasResumen` | 7304 | 10 | `_reservasActivas` | `_reservasTiraHtml` `renderStats` |
| `_reservasTiraHtml` | 28087 | 96 | `_escAttr` `_he` `_qtyText` `_reservasResumen` `_resvFit` | `renderWarehouseMap` |
| `_resizeLogoFile` | 9010 | 23 | `showToast` | `_coLogoPick` `_wizLogoPick` |
| `_restoreMovement` | 19763 | 64 | `_acWrite` `_btnBusy` `_btnReset` `_h` `_humanErr` `_loadTrash` `_progFinRestaurado` `_progStart` `_reloadWhenIdle` `_sysCacheDrop` `_trashDrop` `manageMaterial` `renderAll` `showToast` | `_paintTrash` |
| `_restoreTab` | 10131 | 11 | `showTab` | `loadDataFromGoogle` |
| `_resvFit` | 28076 | 8 | — | `_reservasTiraHtml` |
| `_resvImpideDialogo` | 28329 | 23 | `_showConfirm` `unlockMaterialConfirm` | `_rdwMoveFromDrawer` `_rdwReassignFromDrawer` `_reservaImpide` |
| `_roleBadge` | 34674 | 4 | `_displayRole` `_he` | `_renderUsersTable` |
| `_rotuloHistorico` | 12014 | 8 | `_btnLabel` | `_loadOlderHistoryClicked` `_spotMovementRows` |
| `_rotulosDeBarra` | 12942 | 27 | — | `drawInventoryCharts` |
| `_rowLeave` | 36375 | 20 | — | `_doDeleteMovementRow` `_rowLeaveAll` `_trashDrop` `_wireSimilarGroups` |
| `_rowLeaveAll` | 36403 | 8 | `_rowLeave` | `_cfgCall` `_cfgPickBarra` `_emptyTrash` `_locBarra` `_matCall` `_pmDirDelete` |
| `_rowModeBarHtml` | 7754 | 12 | `_he` `_rowModeHint` `setRowMode` | — |
| `_rowModeHint` | 7767 | 5 | — | `_applyRowMode` `_rowModeBarHtml` |
| `_runDataCheck` | 20106 | 17 | `_btnBusy` `_btnReset` `_drawDataCheck` `_h` `_humanErr` `processMovement` `runDataQualityScan` `showToast` | `_drawDataCheck` `_renderSystemTab` |
| `_safeOn` | 37341 | 9 | — | — |
| `_saveArchiveCutoff` | 18594 | 8 | `_h` `_stripTags` `processMovement` `showToast` `updateConfig` | `_renderSystemTab` |
| `_saveCache` | 35755 | 5 | — | `loadDataFromGoogle` |
| `_saveColView` | 8262 | 7 | `_colCfg` | `_wireColEdit` `resetColEdit` |
| `_saveCompanyProfile` | 18861 | 40 | `_btnBusy` `_btnLabel` `_h` `_renderCompanyTab` `_settingMsg` `applyCompanyBranding` `processMovement` `saveCompanyProfile` | `_renderCompanyTab` |
| `_saveDailyReport` | 20040 | 32 | `_btnBusy` `_btnDone` `_drawDailyReport` `_h` `_loadDailyReport` `_sysRemember` `processMovement` `saveDailyReportSettings` `showToast` | `_drawDailyReport` |
| `_savePermSwitch` | 18765 | 20 | `_h` `processMovement` `setRolePerms` `showToast` | `_renderPermissionsTab` |
| `_saveWarehouseRoleLabel` | 18737 | 27 | `_applyWarehouseRoleLabel` `_btnBusy` `_btnDone` `_h` `_renderPermissionsTab` `_setAccountIdentity` `processMovement` `setWarehouseRoleLabel` `showToast` | `_renderPermissionsTab` |
| `_selectedMovements` | 12242 | 7 | `_movsTodos` | `_updateMovActionBar` `deleteSelectedMovements` `editSelectedMovement` `printSelectedLabels` |
| `_selectedStockRows` | 10531 | 9 | — | `_liveStockSelection` `_updateStockSelectBar` `exitSelectedStock` |
| `_selectedUsers` | 34690 | 5 | `_usrPickable` | `_updateUsrActionBar` `deleteSelectedUser` `editSelectedUser` `toggleSelectedUsers` |
| `_sendDailyReportNow` | 20073 | 16 | `_btnBusy` `_btnDone` `_h` `processMovement` `sendDailyReportNow` `showToast` | `_drawDailyReport` |
| `_setAccountIdentity` | 39185 | 59 | `_avatarColor` `_displayRole` `_he` `_initialsFor` `_lineaVersion` `_pintarVersionAjustes` | `_quienGuardar` `_saveWarehouseRoleLabel` `applyRoleUI` `loadDataFromGoogle` |
| `_setColBarMode` | 8458 | 19 | `_colBarEl` | `_cerrarEditorDeColumnas` `finishColEdit` `toggleColEdit` |
| `_setDarkUI` | 37177 | 6 | — | `toggleDarkMode` |
| `_setFavicon` | 9541 | 4 | — | `applyCompanyBranding` |
| `_setModalBusy` | 7161 | 28 | — | `_busyRetry` `_reabrirConLoEscrito` `_submitAttachmentYa` `saveEditMov` `submitMultiEntry` `submitMultiExit` `submitReassign` |
| `_settingMsg` | 24962 | 11 | — | `_cfgCall` `_loadSettings` `_matCall` `_matSetBusy` `_saveCompanyProfile` |
| `_settingsFocusInPanel` | 18334 | 6 | — | `_redrawSettingsWhenFree` |
| `_settingsTabVisible` | 18293 | 5 | — | `_filterSettingsSidebar` |
| `_shieldObserve` | 25184 | 6 | `_shieldOverlays` | `_initModalShield` `_syncModalShield` |
| `_shieldOverlays` | 25146 | 3 | — | `_shieldObserve` `_topOpenOverlay` |
| `_shortStockFix` | 14896 | 92 | `_normKey` `_qty` `_shortStockInfo` `renderAll` `showToast` `syncExitMatTotal` `syncExitRackAvail` | `_errorConocido` |
| `_shortStockInfo` | 14359 | 7 | — | `_shortStockFix` |
| `_showAccessDeniedScreen` | 35414 | 37 | `_accountSwitcherHtml` `_enterGatedScreen` `_he` | `loadDataFromGoogle` |
| `_showConfirm` | 39298 | 46 | — | `_aiRemoveKey` `_catBarra` `_categoriaDesconocida` `_cfgAddAll` `_cfgPickBarra` `_clearErrorLog` `_emptyTrash` `_escAbrir` `_fillMovIds` `_gemeloConfundible` `_locBarra` `_locDeleteGroup` `_locLabelsPrint` `_matBarra` `_ofrecerCorregirLaEntrada` `_packsPanelDelete` `_pmDirDelete` `_quitarFotoDeEstante` `_resvImpideDialogo` `_ubicacionDesconocida` `_undoImport` `_vacDeshacer` `_wireSimilarGroups` `closeMoveModalGuarded` `deleteIncomingItem` `deleteMovementRow` `deleteSelectedMovements` `deleteUserPermanently` `exitSelectedStock` `releaseEmptyReservationsConfirm` `resetColEdit` `saveUser` `submitAttachment` `submitMultiEntry` `submitMultiExit` `toggleSelectedUsers` `unlockMaterialConfirm` |
| `_showGoogleSignIn` | 35235 | 50 | `_accountSwitcherHtml` `_enterGatedScreen` `_he` `_startGoogleLogin` | `loadDataFromGoogle` |
| `_showMovementRows` | 19173 | 11 | `_spotMovementRows` `closeModal` `renderMovements` `showTab` | `_sysActRefHtml` `_verLaEntradaDeLaEntrega` |
| `_showPrompt` | 39360 | 31 | `_he` | `_locRenameGroup` `_matBarra` `_packsPanelEdit` |
| `_showSetupNudge` | 9361 | 24 | `_dismissNudge` `_he` `_nudgeMissing` `_nudgeSetUpNow` | `_nudgeSettingsClosed` `loadDataFromGoogle` |
| `_showSplashReload` | 37262 | 13 | — | — |
| `_shrinkMonitorNames` | 30863 | 12 | — | `_renderMonitor` `openMonitorModal` |
| `_signOut` | 35405 | 8 | `loadDataFromGoogle` | — |
| `_simGroupKey` | 22943 | 3 | `_cfgNorm` | `_dismissSimGroup` `_renderSimilarGroups` |
| `_sincronizarBotonFiltros` | 11344 | 23 | — | `renderMovements` |
| `_sincronizarTarjetas` | 11392 | 7 | `_enModoTarjeta` | `_sincronizarTarjetasMov` `_wireTarjetas` `renderStock` |
| `_sincronizarTarjetasMov` | 11388 | 3 | `_sincronizarTarjetas` | `renderMovements` |
| `_soleRackFor` | 29795 | 7 | `_normKey` `nt` | `_applyMoveMaterial` |
| `_spotMovementRows` | 19197 | 59 | `_btnBusy` `_h` `_movRowIndexAt` `_rotuloHistorico` `_spotMs` `loadOlderHistory` `processMovement` `renderMovements` `showToast` | `_showMovementRows` |
| `_spotMs` | 19193 | 3 | — | `_spotMovementRows` |
| `_startGoogleLogin` | 35298 | 106 | `_idDeDespliegue` `pollLogin` | `_showGoogleSignIn` |
| `_statLabel` | 24571 | 3 | `_infoIc` | `renderProjectView` `renderStats` |
| `_stockLocks` | 10025 | 10 | `_findLock` | `renderStock` |
| `_stockMatchesFor` | 16363 | 10 | `nt` | `_checkIncomingSuggest` |
| `_stockState` | 9992 | 7 | — | `renderStock` `stockBadge` |
| `_stripTags` | 14368 | 9 | — | `_doDeleteIncomingItem` `_doDeleteMovementRow` `_doUnlockMany` `_doUnlockMaterial` `_guardarPrecio` `_handleRackPhotoFileChange` `_humanErr` `_loadOlderHistoryClicked` `_mismoSitio` `_pmDirAdd` `_pmDirDelete` `_propagarALaEntrada` `_quitarFotoDeEstante` `_rebuildStockNow` `_rehacerReserva` `_reservaImpide` `_saveArchiveCutoff` `_tandaPaso` `_vacPorque` `_vacSubmit` `saveIncomingItem` `saveMonitorSettings` `submitLockMaterial` `submitMultiEntry` `submitMultiExit` `submitReassign` |
| `_submitAttachmentYa` | 25015 | 53 | `_btnBusy` `_btnDone` `_btnReset` `_h` `_reloadWhenIdle` `_setModalBusy` `closeModal` `processMovement` `renderAll` `showToast` | `submitAttachment` |
| `_sugAbrir` | 16984 | 31 | `_he` `_sugCaja` `_sugCerrar` `_sugColocar` `_sugFiltrar` `_sugOpciones` `_sugTieneCajaRica` `_sugTitulo` | `_ayudaDeNombres` `_sugArrancar` |
| `_sugApuntarA` | 17128 | 6 | — | `_marcarSitioDeFuera` `_origProjMostrar` `_syncTransferSrcRacks` |
| `_sugArrancar` | 17153 | 72 | `_esCampoDeUbicacion` `_prepararRanurasDeUbicacion` `_ranuraDeUbicacion` `_sugAbrir` `_sugCaja` `_sugCerrar` `_sugColocar` `_sugDesengancharLista` `_sugDesengancharTodas` `_sugElegir` `_sugMarcar` | — |
| `_sugCaja` | 16928 | 15 | — | `_sugAbrir` `_sugArrancar` |
| `_sugCerrar` | 16978 | 5 | — | `_ayudaDeNombres` `_sugAbrir` `_sugArrancar` `_sugElegir` |
| `_sugColocar` | 17054 | 20 | `_enModoTarjeta` | `_sugAbrir` `_sugArrancar` |
| `_sugDesengancharLista` | 17111 | 6 | — | `_sugArrancar` `_sugDesengancharTodas` |
| `_sugDesengancharTodas` | 17145 | 7 | `_sugDesengancharLista` | `_sugArrancar` |
| `_sugElegir` | 17075 | 12 | `_sugCerrar` | `_sugArrancar` |
| `_sugFiltrar` | 16957 | 11 | — | `_sugAbrir` |
| `_suggestedDocName` | 25597 | 10 | — | `addDocGroup` |
| `_sugListaDe` | 17140 | 4 | — | `_esCampoDeUbicacion` |
| `_sugMarcar` | 17088 | 9 | — | `_sugArrancar` |
| `_sugOpciones` | 16945 | 8 | — | `_sugAbrir` |
| `_sugTieneCajaRica` | 16971 | 6 | — | `_sugAbrir` |
| `_sugTitulo` | 17026 | 11 | — | `_sugAbrir` |
| `_syncAdjustCount` | 14090 | 45 | `_readAdjust` `_syncMoveMatTotal` | `_applyMoveMaterial` `_prefillMoveModalMaterial` `setModalType` |
| `_syncBrandWidth` | 9649 | 28 | — | `_fitAppLogo` `applyCompanyBranding` |
| `_syncCabecera` | 9627 | 11 | — | — |
| `_syncCfgBell` | 26881 | 103 | `_cfgCardAction` `_cfgKey` `_dismissSysCard` `_fmtWhen` `_he` `_qtyText` `_todoDo` `_todoDrop` `_todoLoad` | `_renderCfgDeck` `_renderSysDeck` `_renderTodoDeck` |
| `_syncCostLabel` | 15902 | 12 | `_costLabelFor` `_he` `_packFactor` `_syncPackCostMath` `_syncPackNote` | `_matLineTpl` `_packSave` |
| `_syncCostZeroHint` | 16093 | 11 | — | `_matLineTpl` |
| `_syncEntryOffer` | 31417 | 11 | — | `_markArrivedFromPopup` `openIncomingModal` |
| `_syncModalShield` | 25191 | 40 | `_flotaEncima_` `_shieldObserve` `_topOpenOverlay` | `_initModalShield` |
| `_syncMoveMatTotal` | 13990 | 29 | `_readAdjust` | `_applyMoveMaterial` `_fueraAplicar` `_fueraOrigenAuto` `_syncAdjustCount` `setModalType` `validateTransferRows` |
| `_syncMoveTypeBarForRdw` | 29715 | 13 | — | `_rdwMoveFromDrawer` `openMoveModal` |
| `_syncMovSelectAll` | 12226 | 12 | — | `_clearMovSelection` `renderMovements` `toggleMovSelect` |
| `_syncPackCostMath` | 16059 | 21 | `_infoIc` `_packFactor` | `_matLineTpl` `_syncCostLabel` |
| `_syncPackNote` | 15931 | 27 | `_he` `_isPackUnit` `_packAsk` `_packFactor` | `_syncCostLabel` |
| `_syncProductLinks` | 9571 | 23 | — | `applyCompanyBranding` |
| `_syncSaveDisabledForBadFiles` | 25832 | 7 | `_hasRejectedFiles` | `_updateDocPhotoCount` |
| `_syncSettingsTabButtons` | 21552 | 5 | — | `_pintarAjustes` |
| `_syncTransferSrcRacks` | 13152 | 14 | `_escAttr` `_he` `_sugApuntarA` | `renderTransferLocPicker` |
| `_syncUsrSelectAll` | 34715 | 12 | — | `_renderUsersTable` `toggleUsrSelect` |
| `_sysActId` | 18904 | 1 | — | `_renderSystemTab` |
| `_sysActRefHtml` | 18950 | 13 | `_he` `_showMovementRows` | `_renderSystemTab` |
| `_sysCacheDrop` | 19895 | 1 | — | `_doDeleteMovementRow` `_emptyTrash` `_emptyTrashSeguir` `_fillMovIds` `_restoreMovement` `_tandaPaso` `_trashDrop` `_undoImport` `_vacDeshacerAhora` |
| `_sysCacheGet` | 19878 | 14 | — | `_loadMovIdStatus` `_loadTrash` `_loadUsersTable` `_trashDrop` |
| `_sysCachePut` | 19892 | 3 | — | `_guardarUsuario_` `_loadMovIdStatus` `_loadTrash` `_loadUsersTable` `_trashDrop` `deleteUserPermanently` `toggleSelectedUsers` |
| `_sysCajaInicial` | 37728 | 5 | `_he` `_sysSeccionBloqueada` | `_renderSystemTab` |
| `_sysCargarSiAbierta` | 37702 | 4 | `_sysSeccionBloqueada` | `_renderSystemTab` |
| `_sysLoad` | 20557 | 60 | `_he` `_sysRemember` | `_loadAiStatus` `_loadBackupStatus` `_loadDailyReport` `_loadMoves` `_loadSpaceUsage` |
| `_sysRemember` | 20548 | 5 | — | `_saveDailyReport` `_sysLoad` `_vacDeshacerAhora` |
| `_sysRutina` | 36015 | 1 | — | `_announceSystemActivity` |
| `_sysSeccionBloqueada` | 37697 | 3 | — | `_sysCajaInicial` `_sysCargarSiAbierta` |
| `_tandaPaso` | 12459 | 101 | `_busyDelay` `_h` `_isBusyError` `_progEnd` `_progFinish` `_progPararQuitar` `_progStepN` `_quitarMovimientosPorId` `_stripTags` `_sysCacheDrop` `deleteMovements` `loadDataFromGoogle` `processMovement` `showToast` | `_borrarEnTanda` |
| `_terminarPropagacion` | 19148 | 15 | `_reloadWhenIdle` `_verLaEntradaDeLaEntrega` `renderAll` `showToast` | `_propagarALaEntrada` |
| `_textoDeshecho` | 21463 | 14 | — | `_undoImport` |
| `_thisWeeksDeliveries` | 32737 | 15 | `_incStillPending` `_isoDate` | `_refreshMorningPopup` `checkMorningPopup` `openWeekSchedule` |
| `_timeOfDayGreeting` | 34389 | 6 | — | `_applyMorningGreeting` |
| `_tipEnter` | 24678 | 9 | `_tipShow` | — |
| `_tipFollow` | 24718 | 8 | `_tipHide` `_tipPlace` | — |
| `_tipHide` | 24672 | 5 | — | `_tipFollow` |
| `_tipNode` | 24615 | 9 | — | `_tipPlace` `_tipShow` |
| `_tipPlace` | 24655 | 1 | `_floatPlace` `_tipNode` | `_tipFollow` `_tipShow` |
| `_tipShow` | 24657 | 14 | `_tipNode` `_tipPlace` | `_tipEnter` |
| `_toastIgual` | 37043 | 13 | — | `showToast` |
| `_todayIso` | 32448 | 3 | `_isoDate` | `exportMovementsCSV` `exportProjectCSV` `openMoveModal` |
| `_todoAdd` | 36153 | 22 | `_renderTodoDeck` `_todoLoad` `_todoSave` `showToast` | `saveIncomingItem` |
| `_todoDo` | 36197 | 15 | `_entryFromIncoming` `_renderTodoDeck` `_todoLoad` | `_paintDeck` `_syncCfgBell` |
| `_todoDrop` | 36190 | 6 | `_renderTodoDeck` `_todoLoad` `_todoSave` | `_entryTodoResolve` `_paintDeck` `_syncCfgBell` |
| `_todoLoad` | 36133 | 12 | — | `_renderTodoDeck` `_syncCfgBell` `_todoAdd` `_todoDo` `_todoDrop` |
| `_todoSave` | 36146 | 4 | — | `_todoAdd` `_todoDrop` |
| `_toggleAttachRemove` | 25575 | 4 | `_renderAttachExistingDocs` | `_renderAttachExistingDocs` |
| `_toggleBackup` | 20738 | 19 | `_drawBackupBox` `_h` `_loadBackupStatus` `processMovement` `setBackupEnabled` `showToast` | `_drawBackupBox` |
| `_toggleMovFiltros` | 11339 | 4 | — | — |
| `_toggleRdwActions` | 28546 | 21 | `_rdwTitle` `_rdwTitleRack` | — |
| `_topOpenOverlay` | 25153 | 10 | `_shieldOverlays` | `_onShieldKeydown` `_syncModalShield` |
| `_trashDrop` | 19830 | 15 | `_escAttr` `_loadTrash` `_paintTrash` `_rowLeave` `_sysCacheDrop` `_sysCacheGet` `_sysCachePut` | `_restoreMovement` |
| `_trasMoverLoc` | 22766 | 5 | `_locMarkDirty` `_redrawLocGroups` | `_locBarra` |
| `_triggerRackPhotoUpload` | 30183 | 4 | — | — |
| `_ubicacionDesconocida` | 14628 | 74 | `_crearUbicacionYSeguir` `_ponerUbicacion` `_showConfirm` | `_errorConocido` |
| `_ubicacionesConocidas` | 27263 | 8 | — | `_avisarUbicacion` |
| `_ubicacionNoExiste` | 14422 | 17 | — | `_primeraUbicacionMala` |
| `_undoImport` | 21478 | 68 | `_btnBusy` `_btnReset` `_drawImportHistory` `_h` `_progEnd` `_progStart` `_showConfirm` `_sysCacheDrop` `_textoDeshecho` `loadDataFromGoogle` `processMovement` `showToast` `undoImport` | `_drawImportHistory` |
| `_unqueueCfgAdd` | 26467 | 9 | `_cfgKey` `_deckCardLeave` `_renderCfgDeck` | `_cfgAddInline` |
| `_updateDocPhotoCount` | 25925 | 25 | `_syncSaveDisabledForBadFiles` | `_addRejectedFileChip` `_handlePhotoFiles` `addDocGroup` `addDriveRef` |
| `_updateMovActionBar` | 12250 | 35 | `_movCanAct` `_selectedMovements` | `_clearMovSelection` `deleteSelectedMovements` `renderMovements` `toggleMovSelect` `toggleMovSelectAll` |
| `_updateMoveSubmitState` | 7681 | 13 | `_moveFormProblem` | `_applyMoveMaterial` `_entryFromIncoming` `closeModal` `openMoveModal` |
| `_updateStockSelectBar` | 10541 | 13 | `_selectedStockRows` | `clearStockSelection` `renderStock` `toggleStockSelect` |
| `_updateUsrActionBar` | 34739 | 49 | `_selectedUsers` | `_renderUsersTable` `toggleUsrSelect` `toggleUsrSelectAll` |
| `_userCellHtml` | 8639 | 11 | `_escAttr` `_he` `_personName` | `renderMovements` |
| `_userFormMsg` | 35071 | 8 | — | `_guardarUsuario_` `deleteUserPermanently` `resetUserForm` `saveUser` |
| `_userInlineHtml` | 8674 | 7 | `_escAttr` `_he` `_personName` | `_paintTrash` |
| `_usrPickable` | 34688 | 1 | — | `_selectedUsers` |
| `_vacAbrirDesdeEstante` | 28688 | 4 | `closeRackDrawer` `openMoveContents` | `openRackDrawer` |
| `_vacAll` | 29007 | 4 | `_vacRedibujar` | — |
| `_vacAviso` | 29012 | 6 | — | `_vacRedibujar` `_vacSubmit` `openMoveContents` |
| `_vacClave` | 28684 | 3 | `_normKey` | `_vacElegidas` `_vacRedibujar` `_vacSubmit` `openMoveContents` |
| `_vacCorto` | 28675 | 5 | — | `_vacSubmit` |
| `_vacDeshacer` | 29060 | 15 | `_showConfirm` `_vacDeshacerAhora` | `_paintMoves` `_vacSubmit` |
| `_vacDeshacerAhora` | 29076 | 55 | `_acWrite` `_h` `_humanErr` `_limpiarGuardando` `_marcarGuardando` `_paintMoves` `_sysCacheDrop` `_sysRemember` `loadDataFromGoogle` `showToast` `undoMoveBatch` | `_vacDeshacer` |
| `_vacDestAllChanged` | 28975 | 14 | `_vacEstaMixto` `_vacRedibujar` | — |
| `_vacDestinos` | 28904 | 7 | `_normKey` | `openMoveContents` |
| `_vacElegidas` | 29021 | 23 | `_qty` `_vacClave` | `_vacRedibujar` `_vacSubmit` |
| `_vacEstaMixto` | 28969 | 5 | — | `_vacDestAllChanged` |
| `_vacInfo` | 28922 | 8 | — | — |
| `_vacLotes` | 29272 | 8 | — | `_vacRedibujar` `_vacSubmit` |
| `_vacOpcionMixta` | 28965 | 4 | — | `_vacSincroDestino` |
| `_vacPorque` | 29287 | 8 | `_stripTags` | `_vacSubmit` |
| `_vacRedibujar` | 29132 | 99 | `_vacAviso` `_vacClave` `_vacElegidas` `_vacLotes` `_vacSincroDestino` | `_vacAll` `_vacDestAllChanged` `_vacSubmit` `openMoveContents` |
| `_vacSincroDestino` | 28991 | 12 | `_vacOpcionMixta` | `_vacRedibujar` |
| `_vacSubmit` | 29296 | 200 | `_acWrite` `_aplicarStockDelServidor` `_btnBusy` `_btnDone` `_errorConocido` `_h` `_humanErr` `_limpiarGuardando` `_marcarGuardando` `_normKey` `_stripTags` `_vacAviso` `_vacClave` `_vacCorto` `_vacDeshacer` `_vacElegidas` `_vacLotes` `_vacPorque` `_vacRedibujar` `closeModal` `loadDataFromGoogle` `moveLocationContents` `openMoveContents` `renderAll` `showToast` | — |
| `_valorLegible` | 19012 | 5 | — | `_ofrecerCorregirLaEntrada` |
| `_verLaEntradaDeLaEntrega` | 19164 | 8 | `_entradasDeLaEntrega` `_showMovementRows` `showToast` | `_terminarPropagacion` |
| `_vigilarGuardar` | 36480 | 49 | — | `_barraMarcados` `_drawDailyReport` `_renderCompanyTab` `_renderPermissionsTab` |
| `_vigilarVentanasQueSeAbren` | 36650 | 65 | `_btnReset` `_equisMedir` | — |
| `_visibleColCount` | 8270 | 9 | `_colHidden` `_colOrder` `_colSuppressed` | `renderMovements` `renderStock` |
| `_weekArrivals` | 32621 | 11 | `_incInWeek` `_incOnDay` | `openWeekSchedule` `showMorningPopup` |
| `_weekBounds` | 32588 | 6 | `_isoDate` | `_incInWeek` `_overdueThisWeek` |
| `_wireColEdit` | 8555 | 50 | `_colCfg` `_colHidden` `_colOrder` `_saveColView` | `renderColHead` `renderMovements` |
| `_wireImportSheetPicker` | 20969 | 4 | `_parseImportSheet` | `_parseImportSheet` `_renderImportPreview` |
| `_wireLocDnD` | 22772 | 52 | `_locMarkDirty` `_redrawLocGroups` | `_redrawLocGroups` |
| `_wireLocMerge` | 22606 | 6 | `_locBarra` | `_redrawLocGroups` |
| `_wireSimilarGroups` | 23034 | 59 | `_applyMergeLocally` `_btnBusy` `_dismissSimGroup` `_h` `_mergeFailed` `_refreshSimHeader` `_rowLeave` `_showConfirm` `mergeConfigValues` `processMovement` | `_pintarAjustes` |
| `_wireTarjetas` | 11422 | 42 | `_cerrarEditorDeColumnas` `_enModoTarjeta` `_sincronizarTarjetas` | `_wireTarjetasMov` `_wireTarjetasStock` |
| `_wireTarjetasMov` | 11415 | 1 | `_wireTarjetas` | — |
| `_wireTarjetasStock` | 11416 | 1 | `_wireTarjetas` | — |
| `_wizAddEmpty` | 9084 | 10 | `_wizCaja` `_wizDibuja` | `_wizHd` `_wizTecla` `wizRender` |
| `_wizAddUserRow` | 9233 | 11 | `_wizDrawUsers` `_wizSyncUsers` | `_wizDrawUsers` `wizRender` |
| `_wizCaja` | 9073 | 5 | — | `_wizAddEmpty` `_wizDibuja` `_wizParpadea` |
| `_wizChoca` | 9097 | 6 | `_wizLee` | `_wizCommit` |
| `_wizCommit` | 9119 | 17 | `_wizChoca` `_wizNorm` `_wizParpadea` `_wizPone` `showToast` | `_wizDibuja` `_wizTecla` |
| `_wizDibuja` | 9157 | 31 | `_escAttr` `_wizCaja` `_wizCommit` `_wizLee` `_wizQuita` `_wizTecla` | `_wizAddEmpty` `_wizGenerate` `_wizPreset` `_wizQuita` `wizRender` |
| `_wizDrawUsers` | 9254 | 15 | `_escAttr` `_wizAddUserRow` `_wizRemoveUser` | `_wizAddUserRow` `_wizRemoveUser` `wizRender` |
| `_wizExpand` | 9197 | 11 | — | `_wizGenerate` |
| `_wizGenerate` | 9209 | 18 | `_wizDibuja` `_wizExpand` `showToast` | `wizRender` |
| `_wizHd` | 9189 | 5 | `_wizAddEmpty` | `wizRender` |
| `_wizLee` | 9067 | 3 | — | `_wizChoca` `_wizDibuja` `_wizTecla` |
| `_wizLogoPick` | 9034 | 9 | `_resizeLogoFile` | `wizRender` |
| `_wizNorm` | 9078 | 1 | — | `_wizCommit` `_wizPurga` `wizValidate` |
| `_wizParpadea` | 9106 | 9 | `_wizCaja` | `_wizCommit` |
| `_wizPone` | 9070 | 3 | — | `_wizCommit` `_wizTecla` |
| `_wizPreset` | 9044 | 6 | `_wizDibuja` | `wizRender` |
| `_wizPurga` | 9150 | 6 | `_wizNorm` | `wizCollect` |
| `_wizQuita` | 9095 | 1 | `_wizDibuja` | `_wizDibuja` |
| `_wizRemoveUser` | 9244 | 1 | `_wizDrawUsers` `_wizSyncUsers` | `_wizDrawUsers` |
| `_wizSyncUsers` | 9246 | 7 | — | `_wizAddUserRow` `_wizRemoveUser` `wizFinish` |
| `_wizTecla` | 9137 | 11 | `_wizAddEmpty` `_wizCommit` `_wizLee` `_wizPone` | `_wizDibuja` |
| `_wqPump` | 15188 | 6 | `_cierreDeTanda` | `_acWrite` |
| `abrirAjustesEn` | 7464 | 5 | `_puedeAbrirAjustes` `openSettingsModal` | `openCategorySettings` `renderWarehouseMap` |
| `abrirNovedades` | 39055 | 20 | `_nvGuardar` `_nvPintar` `_nvPintarPunto` | `_nvAlArrancar` |
| `addDocGroup` | 25610 | 93 | `_arrastrarParaOrdenar` `_camaraOtraVez` `_handlePhotoFiles` `_he` `_suggestedDocName` `_updateDocPhotoCount` `addDriveRef` `toggleDriveAttach` `triggerCameraCapture` `triggerGalleryPick` | `resetAttachDocBuilder` `resetDocBuilder` |
| `addDriveRef` | 25893 | 31 | `_updateDocPhotoCount` `extractDriveId` `showToast` | `addDocGroup` |
| `addExitLocRowMat` | 16696 | 24 | `_escAttr` `removeExitLocRowMat` `syncExitMatTotal` `syncExitRackAvail` | `addExitMatLine` `autoFillExitMatRows` |
| `addExitMatLine` | 16621 | 65 | `_catHelperHtml` `_catOptionsElegir` `_checkExitMatSuggest` `addExitLocRowMat` `autoFillExitMatRows` `removeExitMatLine` `syncExitRackAvail` `updateExitMatNameList` | `_fillExitLinesFrom` `_initMultiExitSection` |
| `addExitRow` | 13058 | 20 | `removeExitRow` `updateExitTotal` `validateExitRows` | `autoFillExitRows` `openMoveModal` |
| `addLocRow` | 13015 | 20 | `removeLocRow` `updateLocTotal` `updateNotifyPreview` | `openMoveModal` |
| `addLocRowMat` | 16280 | 14 | `_attachMatLocQtyListener` `removeLocRowMat` `syncMatLineQty` | `_matLineTpl` `addMatLine` |
| `addMatLine` | 16228 | 29 | `_fillSharedFromHistory` `_matLineTpl` `addLocRowMat` `updateMatLineNameList` `updateMultiMatTotal` | `_initMultiMatSection` |
| `addTransferRow` | 13226 | 43 | `removeTransferRow` `renderTransferLocPicker` `validateTransferRows` | `_initMultiTransferSection` `_prefillMoveModalMaterial` `addTransferRowFromChip` |
| `addTransferRowFromChip` | 13190 | 35 | `_qty` `addTransferRow` `renderTransferLocPicker` `validateTransferRows` | `renderTransferLocPicker` |
| `adjustIsDown` | 9913 | 3 | — | `renderMovements` `renderProjectView` |
| `aiExtractFromIncoming` | 34593 | 27 | `_applyAiResultToIncomingModal` `_pickFileForAI` `_readFileAsBase64` `extractDocumentInfo` | — |
| `aiExtractFromModal` | 34531 | 24 | `_applyAiResultToEntryModal` `_pickFileForAI` `_readFileAsBase64` `extractDocumentInfo` | — |
| `applyCompanyBranding` | 9450 | 87 | `_fetchPrivateFile` `_fitAppLogo` `_setFavicon` `_syncBrandWidth` `_syncProductLinks` | `_saveCompanyProfile` `loadDataFromGoogle` |
| `applyRoleUI` | 38358 | 69 | `_basicPintar` `_escPintarBoton` `_ponerEquis` `_puedeAbrirAjustes` `_setAccountIdentity` | `loadDataFromGoogle` |
| `applySimilarHint` | 26181 | 8 | `checkStock` `updateNotifyPreview` | — |
| `autoExtractName` | 14186 | 9 | `updateNotifyPreview` | — |
| `autoFillExitMatRows` | 17704 | 18 | `_normKey` `addExitLocRowMat` `nt` `showToast` `syncExitRackAvail` | `_applyExitMatSuggest` `_fillExitLinesFrom` `addExitMatLine` |
| `autoFillExitRows` | 13341 | 27 | `_normKey` `addExitRow` `nt` | — |
| `buildDocMap` | 10469 | 45 | `_mdyToIso` `nt` | `renderStock` |
| `catBadge` | 9946 | 5 | `_he` `nt` | `_filterMatList` `_incItemHtml` `_incRowHtml` `_monSectionHtml` `_renderPacksPanel` `renderMovements` `renderStock` |
| `cerrarNovedades` | 39076 | 5 | `_nvPintarPunto` | `_nvPintar` |
| `checkMorningPopup` | 32512 | 20 | `_incOnDay` `_incStillPending` `_isoDate` `_thisWeeksDeliveries` `showMorningPopup` | `loadDataFromGoogle` |
| `checkStock` | 14137 | 38 | `_fillQtyFromAvail` `_he` `_normKey` `locSummary` `nt` | `_applyAiResultToEntryModal` `_applyMoveMaterial` `_prefillMoveModalMaterial` `applySimilarHint` `setModalType` |
| `clearStockSelection` | 10555 | 5 | `_updateStockSelectBar` | `closeModal` |
| `closeAccountMenu` | 39132 | 11 | — | `openLegal` |
| `closeIfOutside` | 25298 | 5 | `_flashModalHeader` | — |
| `closeMediaPreview` | 30174 | 8 | `_releaseMediaPreviewBlob` | — |
| `closeModal` | 25268 | 26 | `_btnReset` `_clearRowModes` `_nudgeSettingsClosed` `_refreshCatHelpers` `_updateMoveSubmitState` `clearStockSelection` `refreshCategoryDropdowns` `refreshDropdowns` `resetAttachDocBuilder` | `_aiSetupFromEmail` `_cerrarYSeguir` `_emailImportAMano` `_emailSaveAll` `_guardarUsuario_` `_incDupCrearIgual` `_incDupEditarLaQueExiste` `_incomingDeleted` `_quienGuardar` `_quienSaltar` `_showMovementRows` `_submitAttachmentYa` `_vacSubmit` `closeMoveModalGuarded` `deleteUserPermanently` `saveEditMov` `saveIncomingItem` `saveMonitorSettings` `submitLockMaterial` `submitMultiEntry` `submitMultiExit` `submitReassign` `submitReportIssue` |
| `closeMorningPopup` | 34493 | 9 | `_isoDate` | — |
| `closeMoveModalGuarded` | 25502 | 12 | `_moveModalHasData` `_showConfirm` `closeModal` | — |
| `closeRackDrawer` | 29994 | 4 | — | `_rdwMoveFromDrawer` `_rdwReassignFromDrawer` `_refreshOpenRackDrawer` `_vacAbrirDesdeEstante` |
| `deleteIncomingItem` | 32135 | 11 | `_doDeleteIncomingItem` `_showConfirm` | — |
| `deleteMovementRow` | 12137 | 17 | `_doDeleteMovementRow` `_movPorClave` `_progStart` `_showConfirm` | `renderMovements` |
| `deleteSelectedMovements` | 12361 | 52 | `_borrarEnTanda` `_doDeleteMovementRow` `_progStart` `_selectedMovements` `_showConfirm` `_updateMovActionBar` | — |
| `deleteSelectedUser` | 35059 | 6 | `_selectedUsers` `deleteUserPermanently` | — |
| `deleteUserPermanently` | 35012 | 43 | `_btnBusy` `_btnDone` `_h` `_renderUsersTable` `_showConfirm` `_sysCachePut` `_userFormMsg` `closeModal` `deleteUserRow` `processMovement` `showToast` | `deleteSelectedUser` |
| `dismissToast` | 37167 | 6 | — | `_limpiarGuardando` `showToast` |
| `displayName` | 8606 | 3 | — | `exportMovementsCSV` `exportProjectCSV` `renderMovements` `renderProjectView` `sendPmGroupedEmails_` `updateMatList` |
| `drawInventoryCharts` | 12971 | 42 | `_cargarCharts` `_rotulosDeBarra` | — |
| `editSelectedMovement` | 12331 | 5 | `_selectedMovements` `openEditMovModal` | — |
| `editSelectedUser` | 34847 | 5 | `_selectedUsers` `editUser` | — |
| `editUser` | 34956 | 28 | `_mostrarInvitar` | `editSelectedUser` |
| `exitSelectedStock` | 10596 | 59 | `_exitBloqueado` `_fillExitLinesFrom` `_selectedStockRows` `_showConfirm` `openMoveModal` | — |
| `exportMovementsCSV` | 27750 | 17 | `_csvCell` `_movsTodos` `_todayIso` `displayName` `nt` | — |
| `exportProjectCSV` | 27768 | 16 | `_csvCell` `_todayIso` `displayName` `nt` | — |
| `extractDriveId` | 11069 | 10 | — | `_fetchPrivateFile` `_renderAttachExistingDocs` `addDriveRef` `renderDocLinks` `renderStock` |
| `finishColEdit` | 8497 | 31 | `_colCfg` `_colDef` `_h` `_labelKey` `_ownsLabelKey` `_setColBarMode` `processMovement` `saveColumnPrefs` `showToast` | — |
| `getBase64` | 8732 | 31 | `_leerBase64Crudo` | `_onReportIssuePhotos` |
| `loadDataFromGoogle` | 35485 | 199 | `_announceSystemActivity` `_applyData` `_checkVersionMatch` `_connDatosAlDia` `_handleNeedsSetup` `_he` `_hideSplash` `_loadCache` `_nvAlArrancar` `_offerSetupIfUnconfigured` `_refreshOpenExitForm` `_restoreTab` `_saveCache` `_setAccountIdentity` `_showAccessDeniedScreen` `_showGoogleSignIn` `_showSetupNudge` `applyCompanyBranding` `applyRoleUI` `checkMorningPopup` `getInitialData` `getSetupState` `refreshCategoryDropdowns` `refreshDropdowns` `refreshProjectDropdown` `renderActiveUsers` `renderAll` `setConnStatus` `setLoading` `showToast` | `_applyCfgChangeLocally` `_catBarra` `_cfgPickBarra` `_commitImport` `_emailSaveAll` `_incomingDeleted` `_locBarra` `_matCall` `_pulseOk` `_rebuildStockNow` `_reloadWhenIdle` `_signOut` `_tandaPaso` `_undoImport` `_vacDeshacerAhora` `_vacSubmit` `saveEditMov` `wizFinish` |
| `locSummary` | 9754 | 6 | — | `checkStock` `renderStock` |
| `monitorSelectAll` | 30896 | 15 | `_renderMonitor` | — |
| `moveBadge` | 9882 | 17 | `normMT` | `renderMovements` |
| `normMT` | 9875 | 6 | `nt` | `moveBadge` `refreshDropdowns` `renderMovements` `renderProjectView` `renderStats` `rowClass` |
| `nt` | 7326 | 1 | — | `_buildRackMap` `_catLabelFor` `_checkExitMatSuggest` `_checkIncomingSuggest` `_checkStockSuggest` `_entryFromIncoming` `_exitLiveNotice` `_fillEditGapsFromHistory` `_fillExitLinesFrom` `_fillSharedFromHistory` `_findSimilarMaterial` `_fueraAplicar` `_fueraDelMaterial` `_fueraOrigenAuto` `_fueraSobrante` `_fueraSugerir` `_incDupPreguntar` `_incDuplicados` `_incMatchesMove` `_lvReasons` `_monToggleItem` `_renderCategoriesTab` `_renderMonitor` `_soleRackFor` `_stockMatchesFor` `autoFillExitMatRows` `autoFillExitRows` `buildDocMap` `catBadge` `checkStock` `exportMovementsCSV` `exportProjectCSV` `normMT` `openEditMovModal` `openMonitorModal` `openRackDrawer` `openReassignModal` `renderMovements` `renderProjectView` `renderStock` `renderTransferLocPicker` `renderWarehouseMap` `submitMultiEntry` `syncExitRackAvail` `triggerSimilarCheck` `updateExitMatNameList` `updateMatLineNameList` `updateMatList` `validateExitRows` `validateTransferRows` |
| `nz` | 7325 | 1 | — | — |
| `openAttachModal` | 25580 | 12 | `_parseDocLinksList` `_renderAttachExistingDocs` `resetAttachDocBuilder` | `renderMovements` |
| `openCategorySettings` | 7470 | 3 | `abrirAjustesEn` | `_catHelperHtml` |
| `openEditMovModal` | 39556 | 69 | `_avisoDeAntiguedad` `_fillEditGapsFromHistory` `_movPorClave` `nt` `showToast` | `editSelectedMovement` `renderMovements` |
| `openEmailImport` | 32199 | 9 | — | — |
| `openIncomingModal` | 31270 | 79 | `_he` `_incFirstDocUrl` `_incSetCategory` `_incSyncDateMode` `_isoDate` `_privImgTag` `_syncEntryOffer` | `_emailImportAMano` `_incDupEditarLaQueExiste` `_markArrivedFromPopup` |
| `openLegal` | 39099 | 11 | `closeAccountMenu` | — |
| `openLockModal` | 30345 | 15 | `_proPitch` | `_candPulsado` |
| `openMediaPreview` | 30034 | 121 | `_dataUrlToBlob` `_fetchPrivateFile` `_he` `_releaseMediaPreviewBlob` | — |
| `openMonitorModal` | 30689 | 39 | `_renderMonitor` `_shrinkMonitorNames` `nt` | — |
| `openMoveContents` | 28693 | 174 | `_buildRackMap` `_escAttr` `_findLock` `_he` `_vacAviso` `_vacClave` `_vacDestinos` `_vacRedibujar` | `_repintarTrasReserva` `_vacAbrirDesdeEstante` `_vacSubmit` |
| `openMoveModal` | 13393 | 89 | `_equisMedir` `_focusMoveName` `_initMultiTransferSection` `_syncMoveTypeBarForRdw` `_todayIso` `_updateMoveSubmitState` `addExitRow` `addLocRow` `resetDocBuilder` `setModalType` | `_entryFromIncoming` `_escHacer` `_rdwMoveFromDrawer` `exitSelectedStock` |
| `openRackDrawer` | 28372 | 145 | `_buildRackMap` `_findLock` `_he` `_pintarSiCambia` `_rdwBoton` `_rdwTitle` `_vacAbrirDesdeEstante` `nt` | `_escHacer` `_refreshOpenRackDrawer` `_repintarCajonSiProcede` |
| `openReassignModal` | 29497 | 56 | `_catOptions` `_findLock` `_he` `_normKey` `_raSyncDesde` `nt` | `_rdwReassignFromDrawer` |
| `openReportIssueModal` | 9681 | 15 | `_renderReportIssuePreview` | — |
| `openSettingsModal` | 18225 | 33 | `_clearRowModes` `_filterSettingsSidebar` `_loadSettings` `_pintarVersionAjustes` `_renderSettingsTab` | `_aiSetupFromEmail` `_nudgeSetUpNow` `_openSystemActivity` `abrirAjustesEn` |
| `openUserForm` | 34841 | 5 | `resetUserForm` | — |
| `openUsersModal` | 34647 | 5 | `_loadUsersTable` `resetUserForm` | — |
| `openWeekSchedule` | 34326 | 13 | `_isoDate` `_overdueThisWeek` `_thisWeeksDeliveries` `_weekArrivals` `showMorningPopup` `showToast` | — |
| `printSelectedLabels` | 12318 | 12 | `_labelsFromMovements` `_openLabels` `_selectedMovements` `showToast` | — |
| `qrBytes` | 32938 | 12 | — | `qrCodewords` |
| `qrCodewords` | 32959 | 48 | `qrBytes` `qrDatosDe` `qrEC` `qrVersionPara` | `qrMatriz` |
| `qrDatosDe` | 32932 | 4 | — | `qrCodewords` `qrVersionPara` |
| `qrEC` | 32901 | 11 | `qrGenPoly` `qrMul` | `qrCodewords` |
| `qrFormato` | 33143 | 8 | — | `qrGenerar` |
| `qrGenerar` | 33161 | 40 | `qrFormato` `qrMascara` `qrMatriz` `qrPenaliza` `qrVersionBits` | `qrSvg` |
| `qrGenPoly` | 32886 | 13 | `qrMul` | `qrEC` |
| `qrMascara` | 33085 | 12 | — | `qrGenerar` |
| `qrMatriz` | 33009 | 75 | `qrCodewords` | `qrGenerar` |
| `qrMul` | 32880 | 4 | — | `qrEC` `qrGenPoly` |
| `qrPenaliza` | 33098 | 44 | — | `qrGenerar` |
| `qrSvg` | 33205 | 19 | `qrGenerar` | `_labelQr` `_locLabelHtml` |
| `qrVersionBits` | 33152 | 7 | — | `qrGenerar` |
| `qrVersionPara` | 32951 | 7 | `qrDatosDe` | `qrCodewords` |
| `refreshCategoryDropdowns` | 7479 | 30 | `_catOptions` `_catOptionsElegir` `_refreshCatHelpers` | `_applyCfgChangeLocally` `closeModal` `loadDataFromGoogle` |
| `refreshDropdowns` | 27607 | 131 | `_recomputeCfgDeck` `normMT` `updateMatList` | `_applyCfgChangeLocally` `_applyMergeLocally` `_cfgAddValue` `_locBarra` `_locMarkDirty` `closeModal` `loadDataFromGoogle` |
| `refreshProjectDropdown` | 12837 | 7 | — | `loadDataFromGoogle` |
| `releaseEmptyReservationsConfirm` | 28193 | 28 | `_doUnlockMany` `_reservasActivas` `_showConfirm` `showToast` | — |
| `removeExitLocRowMat` | 16721 | 6 | `syncExitMatTotal` `syncExitRackAvail` | `addExitLocRowMat` |
| `removeExitMatLine` | 16687 | 8 | `updateMultiExitTotal` | `addExitMatLine` |
| `removeExitRow` | 13079 | 7 | `updateExitTotal` `validateExitRows` | `addExitRow` |
| `removeLocRow` | 13036 | 6 | `updateLocTotal` | `addLocRow` |
| `removeLocRowMat` | 16295 | 6 | `syncMatLineQty` | `addLocRowMat` |
| `removeMatLine` | 16272 | 7 | `updateMultiMatTotal` | `_matLineTpl` |
| `removeTransferRow` | 13270 | 13 | `renderTransferLocPicker` `validateTransferRows` | `addTransferRow` |
| `renderActiveUsers` | 39267 | 28 | `_displayRole` `_he` | `_pulseOk` `loadDataFromGoogle` `toggleAccountMenu` |
| `renderAll` | 30584 | 50 | `_activeTab` `_devolverLosQueSiguen` `_refrescarAjustesAbiertos` `_refreshMorningPopup` | `_alsoArrivedSave` `_aplicarStockDelServidor` `_doDeleteMovementRow` `_locMarkDirty` `_quitarMovimientosPorId` `_restoreMovement` `_shortStockFix` `_submitAttachmentYa` `_terminarPropagacion` `_vacSubmit` `loadDataFromGoogle` `saveEditMov` `saveIncomingItem` |
| `renderColHead` | 8447 | 8 | `_colCfg` `_colHeadRowHtml` `_fijarMinTabla` `_wireColEdit` | `_applyColumnPrefs` `renderStock` |
| `renderDocLinks` | 11234 | 42 | `_escAttr` `_he` `_privImgTag` `extractDriveId` | `renderMovements` |
| `renderIncoming` | 31046 | 4 | `renderIncomingTable` `renderIncomingWeekGrid` | — |
| `renderIncomingTable` | 31102 | 77 | `_he` `_incCamposBuscables` `_incIsOverdue` `_incRowHtml` `_isoDate` | `renderIncoming` |
| `renderIncomingWeekGrid` | 31051 | 42 | `_dayLabel` `_incItemHtml` `_incOnDay` `_isoDate` | `renderIncoming` |
| `renderMovements` | 11465 | 533 | `_buscarTambienEnElArchivo` `_celdaDeTarjeta` `_colHeadRowHtml` `_colHidden` `_colOrder` `_escAttr` `_fijarMinTabla` `_he` `_loadMoreMovements` `_movCanAct` `_movsMasNuevoPrimero` `_movsTodos` `_pintarSiCambia` `_sincronizarBotonFiltros` `_sincronizarTarjetasMov` `_syncMovSelectAll` `_updateMovActionBar` `_userCellHtml` `_visibleColCount` `_wireColEdit` `adjustIsDown` `catBadge` `deleteMovementRow` `displayName` `moveBadge` `normMT` `nt` `openAttachModal` `openEditMovModal` `renderDocLinks` `rowClass` `signoPorLaForma` `toggleMovSelect` | `_loadMoreMovements` `_loadOlderHistoryClicked` `_pintarGuardado` `_showMovementRows` `_spotMovementRows` |
| `renderProjectView` | 12845 | 67 | `_canSeeCosts` `_he` `_personLabel` `_statLabel` `adjustIsDown` `displayName` `normMT` `nt` `signoPorLaForma` `stockBadge` | — |
| `renderStats` | 10276 | 191 | `_alertasDeStock` `_buildStockDetailPanel` `_canSeeCosts` `_cifraPorUnidad` `_normKey` `_porUnidadDeMedida` `_reservasResumen` `_statLabel` `normMT` | `saveMonitorSettings` |
| `renderStock` | 10837 | 225 | `_boneyardMarca` `_catLabelFor` `_celdaDeTarjeta` `_colHidden` `_colOrder` `_colSuppressed` `_escAttr` `_he` `_levelsCell` `_lockLines` `_privImgTag` `_sincronizarTarjetas` `_stockLocks` `_stockState` `_updateStockSelectBar` `_visibleColCount` `buildDocMap` `catBadge` `extractDriveId` `locSummary` `nt` `renderColHead` `stockBadge` `toggleStockSelect` | `_doUnlockMany` `_handleRackPhotoFileChange` `_quitarFotoDeEstante` `_repintarTrasReserva` `submitLockMaterial` |
| `renderTransferLocPicker` | 13103 | 45 | `_escAttr` `_he` `_normKey` `_syncTransferSrcRacks` `addTransferRowFromChip` `nt` | `_applyMoveMaterial` `_prefillMoveModalMaterial` `addTransferRow` `addTransferRowFromChip` `removeTransferRow` |
| `renderWarehouseMap` | 27833 | 191 | `_buildRackMap` `_classifyLocation` `_he` `_letterSort` `_locacionesHuerfanas` `_normKey` `_pintarSiCambia` `_puedeAbrirAjustes` `_reservasTiraHtml` `abrirAjustesEn` `nt` | `_doUnlockMany` `_handleRackPhotoFileChange` `_quitarFotoDeEstante` `_repintarTrasReserva` `submitLockMaterial` |
| `resetAttachDocBuilder` | 26102 | 6 | `addDocGroup` | `closeModal` `openAttachModal` |
| `resetColEdit` | 8529 | 24 | `_colCfg` `_defaultColOrder` `_h` `_ownsLabelKey` `_saveColView` `_showConfirm` `processMovement` `saveColumnPrefs` | — |
| `resetDocBuilder` | 26089 | 11 | `_docsPlegar` `addDocGroup` | `openMoveModal` |
| `resetUserForm` | 34985 | 14 | `_mostrarInvitar` `_userFormMsg` | `_guardarUsuario_` `openUserForm` `openUsersModal` |
| `rowClass` | 10052 | 4 | `normMT` | `renderMovements` |
| `runEmailImport` | 32223 | 78 | `_aiSetupFromEmail` `_btnBusy` `_btnLabel` `_emailImportAMano` `_h` `_he` `_humanErr` `_renderEmailDrafts` `parseIncomingEmail` `processMovement` | — |
| `saveEditMov` | 39626 | 113 | `_acWrite` `_aplicarStockDelServidor` `_btnBusy` `_btnLabel` `_clearMovSelection` `_h` `_humanErr` `_setModalBusy` `closeModal` `loadDataFromGoogle` `modifyMovement` `renderAll` `showToast` | — |
| `saveIncomingItem` | 31777 | 209 | `_btnBusy` `_btnDone` `_btnReset` `_busyRetry` `_entryFromIncoming` `_h` `_incAplicarLocal` `_incDupPreguntar` `_incDuplicados` `_limpiarNombre` `_ofrecerCorregirLaEntrada` `_readFileAsBase64` `_reloadWhenIdle` `_stripTags` `_todoAdd` `addIncoming` `closeModal` `processMovement` `renderAll` `showToast` `updateIncoming` | — |
| `saveMonitorSettings` | 31005 | 39 | `_h` `_qty` `_stripTags` `closeModal` `processMovement` `renderStats` `setMonitoredMaterials` `showToast` `updateMinStockBulk` | — |
| `saveUser` | 35080 | 31 | `_dominioParecido` `_guardarUsuario_` `_showConfirm` `_userFormMsg` | — |
| `setConnStatus` | 38431 | 108 | `_barraArriba` `_hideSplash` | `_pulseFail` `_pulseOk` `loadDataFromGoogle` |
| `setLoading` | 37289 | 9 | — | `loadDataFromGoogle` |
| `setModalType` | 13585 | 280 | `_ayudaDeNombres` `_boneyardSync` `_fueraOlvidar` `_initMultiExitSection` `_initMultiMatSection` `_initMultiTransferSection` `_marcarSitioDeFuera` `_origProjMostrar` `_plegarCamposSinUso` `_syncAdjustCount` `_syncMoveMatTotal` `checkStock` `updateMatList` | `_moveTypeBarClick` `openMoveModal` |
| `setRowMode` | 7775 | 6 | `_applyRowMode` | `_rowModeBarHtml` |
| `showMorningPopup` | 34403 | 54 | `_applyMorningGreeting` `_incEntryWhere` `_incItemHtml` `_incOnDay` `_overdueThisWeek` `_weekArrivals` | `_refreshMorningPopup` `checkMorningPopup` `openWeekSchedule` |
| `showTab` | 10097 | 32 | `_basicPestanaFuera` `_clearMovSelection` `_clearRowModes` `_equisMedir` | `_markArrivedFromPopup` `_restoreTab` `_showMovementRows` `submitMultiEntry` |
| `showToast` | 37060 | 107 | `_he` `_toastIgual` `dismissToast` | `_acWrite` `_aiRemoveKey` `_aiSaveKey` `_avisarUbicacion` `_backupNow` `_busyRetry` `_cfgAddInline` `_cfgCardAction` `_clearErrorLog` `_commitImport` `_crearUbicacionYSeguir` `_doDeleteIncomingItem` `_doDeleteMovementRow` `_doUnlockMany` `_doUnlockMaterial` `_eiSave` `_emailSaveAll` `_emptyTrash` `_emptyTrashSeguir` `_entryFromIncoming` `_fillMovIds` `_guardarPrecio` `_guardarUsuario_` `_handlePhotoFiles` `_incDupEditarLaQueExiste` `_incomingDeleted` `_labelsPrint` `_loadOlderHistoryClicked` `_locCreate` `_locDelete` `_locLabelsPrint` `_locMarkDirty` `_marcarGuardando` `_markArrivedFromPopup` `_matBarra` `_mergeFailed` `_mismoSitio` `_moveTypeBarClick` `_ofrecerCorregirLaEntrada` `_onReportIssuePhotos` `_openSystemActivity` `_pmDirAdd` `_pmDirDelete` `_ponerUbicacion` `_propagarALaEntrada` `_quienGuardar` `_quitarFotoDeEstante` `_rebuildStockNow` `_refreshOpenRackDrawer` `_rehacerReserva` `_reservaImpide` `_resizeLogoFile` `_restoreMovement` `_runDataCheck` `_saveArchiveCutoff` `_saveDailyReport` `_savePermSwitch` `_saveWarehouseRoleLabel` `_sendDailyReportNow` `_shortStockFix` `_spotMovementRows` `_submitAttachmentYa` `_tandaPaso` `_terminarPropagacion` `_todoAdd` `_toggleBackup` `_undoImport` `_vacDeshacerAhora` `_vacSubmit` `_verLaEntradaDeLaEntrega` `_wizCommit` `_wizGenerate` `addDriveRef` `autoFillExitMatRows` `deleteUserPermanently` `finishColEdit` `loadDataFromGoogle` `openEditMovModal` `openWeekSchedule` `printSelectedLabels` `releaseEmptyReservationsConfirm` `saveEditMov` `saveIncomingItem` `saveMonitorSettings` `submitAttachment` `submitLockMaterial` `submitMultiEntry` `submitMultiExit` `submitReassign` `submitReportIssue` `wizFinish` `wizValidate` |
| `signoPorLaForma` | 9919 | 3 | — | `renderMovements` `renderProjectView` |
| `stockBadge` | 10000 | 4 | `_he` `_stockState` | `renderProjectView` `renderStock` |
| `submitAttachment` | 24987 | 27 | `_collectDocGroups` `_showConfirm` `_submitAttachmentYa` `showToast` | — |
| `submitLockMaterial` | 30361 | 37 | `_btnBusy` `_btnLabel` `_h` `_rebuildLocksIndex` `_repintarCajonSiProcede` `_stripTags` `closeModal` `lockMaterial` `processMovement` `renderStock` `renderWarehouseMap` `showToast` | — |
| `submitMultiEntry` | 17860 | 358 | `_aplicarStockDelServidor` `_btnBusy` `_btnLabel` `_busyRetry` `_cerrarYSeguir` `_collectDocGroups` `_entryTodoResolve` `_entryUnitCost` `_errorConocido` `_falloDeEntorno` `_h` `_labelsFromEntry` `_labelsFromMovements` `_limpiarGuardando` `_offerAlsoArrived` `_openLabels` `_pintarGuardado` `_primerGemelo` `_primeraUbicacionMala` `_qty` `_reabrirConLoEscrito` `_reloadWhenIdle` `_setModalBusy` `_showConfirm` `_stripTags` `addMultiEntry` `closeModal` `nt` `processMovement` `showTab` `showToast` | — |
| `submitMultiExit` | 17723 | 136 | `_aplicarStockDelServidor` `_btnBusy` `_btnLabel` `_busyRetry` `_entryTodoResolve` `_errorConocido` `_h` `_normKey` `_pintarGuardado` `_qty` `_reloadWhenIdle` `_setModalBusy` `_showConfirm` `_stripTags` `addMultiExit` `closeModal` `processMovement` `showToast` | — |
| `submitReassign` | 29590 | 94 | `_aplicarStockDelServidor` `_btnBusy` `_btnDone` `_btnReset` `_errorConocido` `_h` `_isoDate` `_labelsFromMovements` `_openLabels` `_pintarGuardado` `_reloadWhenIdle` `_setModalBusy` `_stripTags` `closeModal` `processMovement` `reassignMaterial` `showToast` | — |
| `submitReportIssue` | 9726 | 27 | `_activeTab` `_btnBusy` `_btnLabel` `_h` `closeModal` `reportIssue` `showToast` | — |
| `switchSettingsTab` | 21577 | 21 | `_clearRowModes` `_limpiarAvisoAjustes` `_renderSettingsTab` | — |
| `syncExitMatTotal` | 16728 | 9 | `_qty` `_qtyText` `updateMultiExitTotal` | `_applyMoveMaterial` `_prefillMoveModalMaterial` `_refreshOpenExitForm` `_shortStockFix` `addExitLocRowMat` `removeExitLocRowMat` |
| `syncExitRackAvail` | 16827 | 21 | `_findLock` `_normKey` `_qty` `nt` | `_applyExitMatSuggest` `_applyMoveMaterial` `_prefillMoveModalMaterial` `_refreshOpenExitForm` `_shortStockFix` `addExitLocRowMat` `addExitMatLine` `autoFillExitMatRows` `removeExitLocRowMat` |
| `syncMatLineQty` | 16302 | 12 | `_qty` `_qtyText` `updateMultiMatTotal` `updateNotifyPreview` | `_applyIncomingSuggest` `_applyMoveMaterial` `_attachMatLocQtyListener` `_entryFromIncoming` `addLocRowMat` `removeLocRowMat` |
| `toggleAccountMenu` | 39112 | 19 | `heartbeat` `renderActiveUsers` | `togglePresence` |
| `toggleCfgBell` | 27162 | 5 | — | — |
| `toggleColEdit` | 8478 | 5 | `_colCfg` `_setColBarMode` | — |
| `toggleDarkMode` | 37184 | 7 | `_setDarkUI` | — |
| `toggleDriveAttach` | 25882 | 10 | — | `addDocGroup` |
| `toggleEntrySameInfo` | 16261 | 10 | — | `_initMultiMatSection` |
| `toggleExitSameDestination` | 16612 | 8 | — | `_initMultiExitSection` |
| `toggleMovSelect` | 12201 | 7 | `_syncMovSelectAll` `_updateMovActionBar` | `renderMovements` |
| `toggleMovSelectAll` | 12212 | 10 | `_updateMovActionBar` | — |
| `togglePresence` | 39145 | 1 | `toggleAccountMenu` | — |
| `toggleReservasTira` | 28039 | 19 | — | — |
| `toggleSelectedUsers` | 34855 | 43 | `_acWrite` `_h` `_progFinDesactivados` `_progFinReactivados` `_progStart` `_renderUsersTable` `_selectedUsers` `_showConfirm` `_sysCachePut` `removeUser` `updateUser` | — |
| `toggleStockDetail` | 10515 | 4 | — | — |
| `toggleStockPanel` | 30670 | 4 | — | — |
| `toggleStockSelect` | 10521 | 6 | `_updateStockSelectBar` | `renderStock` |
| `toggleUsrSelect` | 34696 | 7 | `_syncUsrSelectAll` `_updateUsrActionBar` | `_renderUsersTable` |
| `toggleUsrSelectAll` | 34704 | 10 | `_updateUsrActionBar` | — |
| `triggerCameraCapture` | 25783 | 4 | — | `addDocGroup` |
| `triggerGalleryPick` | 25788 | 4 | — | `addDocGroup` |
| `triggerSimilarCheck` | 26146 | 34 | `_findSimilarMaterial` `nt` | — |
| `unlockMaterialConfirm` | 30418 | 32 | `_doUnlockMaterial` `_lockById` `_showConfirm` | `_resvImpideDialogo` |
| `updateExitMatNameList` | 16849 | 10 | `nt` | `_applyMoveMaterial` `_prefillMoveModalMaterial` `addExitMatLine` |
| `updateExitTotal` | 13087 | 8 | `_qty` `_qtyText` | `addExitRow` `removeExitRow` |
| `updateLocTotal` | 13043 | 13 | `_qty` `_qtyText` `updateNotifyPreview` | `_applyAiResultToEntryModal` `addLocRow` `removeLocRow` |
| `updateMatLineNameList` | 16326 | 14 | `nt` | `_applyMoveMaterial` `_entryFromIncoming` `_matLineTpl` `addMatLine` |
| `updateMatList` | 26191 | 26 | `displayName` `nt` | `_applyAiResultToEntryModal` `refreshDropdowns` `setModalType` |
| `updateMultiExitTotal` | 16738 | 8 | `_qty` `_qtyText` | `_applyMoveMaterial` `_fillExitLinesFrom` `removeExitMatLine` `syncExitMatTotal` |
| `updateMultiMatTotal` | 16315 | 10 | `_qty` `_qtyText` | `_applyMoveMaterial` `_entryFromIncoming` `addMatLine` `removeMatLine` `syncMatLineQty` |
| `updateNotifyPreview` | 14196 | 36 | `_qty` `_qtyText` | `_applyAiResultToEntryModal` `addLocRow` `applySimilarHint` `autoExtractName` `syncMatLineQty` `updateLocTotal` |
| `validateExitRows` | 13369 | 22 | `_normKey` `_qty` `nt` | `addExitRow` `removeExitRow` |
| `validateTransferRows` | 13284 | 45 | `_findLock` `_normKey` `_qty` `_syncMoveMatTotal` `nt` | `_applyMoveMaterial` `_prefillMoveModalMaterial` `addTransferRow` `addTransferRowFromChip` `removeTransferRow` |
| `wizCollect` | 8856 | 14 | `_wizPurga` | `wizFinish` `wizGo` |
| `wizFinish` | 9270 | 53 | `_btnBusy` `_btnLabel` `_he` `_wizSyncUsers` `loadDataFromGoogle` `saveSetupWizard` `showToast` `wizCollect` | `wizRender` |
| `wizGo` | 8845 | 8 | `wizCollect` `wizRender` `wizValidate` | `wizRender` |
| `wizRender` | 8888 | 113 | `_escAttr` `_he` `_wizAddEmpty` `_wizAddUserRow` `_wizDibuja` `_wizDrawUsers` `_wizGenerate` `_wizHd` `_wizLogoPick` `_wizPreset` `wizFinish` `wizGo` | `wizGo` `wizStart` |
| `wizStart` | 8837 | 7 | `wizRender` | `_handleNeedsSetup` `_offerSetupIfUnconfigured` |
| `wizValidate` | 8871 | 16 | `_wizNorm` `showToast` | `wizGo` |

