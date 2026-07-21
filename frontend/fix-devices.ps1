$ErrorActionPreference = 'Stop'

$sidebarPath = 'src\layout\Sidebar\Sidebar.tsx'
$sidebar = Get-Content $sidebarPath -Raw

if ($sidebar -notmatch 'StorageOutlined') {
    $sidebar = $sidebar -replace `
        '(\s+SpeedOutlined,)', `
        "$1`r`n  StorageOutlined,"
}

if ($sidebar -notmatch "label:\s*'Devices'") {
    $devicesItem = @"
  {
    label: 'Devices',
    path: '/devices',
    icon: <StorageOutlined />,
  },
"@

    $sidebar = $sidebar -replace `
        "(\s+\{\s*label:\s*'Settings')", `
        "`r`n$devicesItem`$1"
}

Set-Content $sidebarPath $sidebar -Encoding utf8


$tablePath = 'src\components\devices\DeviceTable.tsx'
$table = Get-Content $tablePath -Raw

$table = $table -replace `
    "maxHeight:\s*'calc\(100vh - 310px\)',\s*minHeight:\s*360,", `
@"
height: 'calc(100vh - 285px)',
            minHeight: 360,
            overflowY: 'auto',
            overflowX: 'auto',

            '&::-webkit-scrollbar': {
              width: 10,
              height: 10,
            },

            '&::-webkit-scrollbar-thumb': {
              backgroundColor: '#2f7fd3',
              borderRadius: 8,
            },

            '&::-webkit-scrollbar-track': {
              backgroundColor: '#102238',
            },
"@

Set-Content $tablePath $table -Encoding utf8


$pagePath = 'src\pages\Devices\DevicesPage.tsx'
$page = Get-Content $pagePath -Raw

$page = $page -replace `
    "minWidth:\s*\{\s*sm:\s*300,\s*\},", `
@"
minWidth: {
                sm: 320,
              },

              '& .MuiOutlinedInput-root': {
                color: '#ffffff',
                backgroundColor: 'rgba(255, 255, 255, 0.06)',

                '& fieldset': {
                  borderColor: 'rgba(255, 255, 255, 0.35)',
                },

                '&:hover fieldset': {
                  borderColor: '#42a5f5',
                },

                '&.Mui-focused fieldset': {
                  borderColor: '#42a5f5',
                },
              },

              '& .MuiInputLabel-root': {
                color: 'rgba(255, 255, 255, 0.75)',
              },

              '& input::placeholder': {
                color: 'rgba(255, 255, 255, 0.6)',
                opacity: 1,
              },
"@

Set-Content $pagePath $page -Encoding utf8

Write-Host ''
Write-Host 'Devices menu, search styling and table scroll added.' -ForegroundColor Green