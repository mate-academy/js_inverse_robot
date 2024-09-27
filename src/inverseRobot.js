'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const inverRobot = {};
  const robotEntries = Object.entries(robot);

  for (const entrie of robotEntries) {
    const [key, value] = entrie;

    if (inverRobot[value]) {
      return null;
    }
    inverRobot[value] = key;
  };

  return inverRobot;
}

module.exports = inverseRobot;
